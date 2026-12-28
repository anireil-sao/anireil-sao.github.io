import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, Check, CircleUserRound, CloudUpload, LogOut, RotateCcw, ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SkinAvatar } from '../components/SkinAvatar'
import { SkinViewerCanvas } from '../components/SkinViewerCanvas'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../components/Toast'
import { ALLOWED_SKIN_SIZES, MAX_SKIN_BYTES } from '../config'
import { authApi, getApiErrorMessage, resolveSkinUrl } from '../lib/api'
import type { SkinModel } from '../types'

function getRoleLabel(role: string): string {
  const roles: Record<string, string> = {
    owner: 'Основатель', founder: 'Основатель', admin: 'Администратор', moderator: 'Хранитель', developer: 'Разработчик', player: 'Игрок',
  }
  return roles[role.toLowerCase()] ?? 'Игрок'
}

function AuthForm() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const { signIn } = useAuth()

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setPending(true)
    try {
      await signIn(username.trim(), password, mode)
    } catch (reason) {
      setError(getApiErrorMessage(reason))
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="glass-panel auth-card">
      <div className="auth-card-emblem"><CircleUserRound size={24} /></div>
      <span className="section-overline">ЛИЧНЫЙ ПРОФИЛЬ</span>
      <h2>{mode === 'login' ? 'С возвращением' : 'Создать аккаунт'}</h2>
      <p className="auth-description">{mode === 'login' ? 'Войди, чтобы управлять персонажем и скином.' : 'Зарегистрируй ник для своего персонажа в Айнкраде.'}</p>
      <div className="auth-tabs" role="tablist" aria-label="Способ авторизации">
        <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setError('') }}>Вход</button>
        <button type="button" role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'active' : ''} onClick={() => { setMode('register'); setError('') }}>Регистрация</button>
      </div>
      <form className="auth-form" onSubmit={submit}>
        <label>Игровой ник<input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" minLength={3} maxLength={16} pattern="[A-Za-z0-9_]{3,16}" placeholder="Например, Kirito_01" required /></label>
        <label>Пароль<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength={6} maxLength={72} placeholder="Не менее 6 символов" required /></label>
        {mode === 'register' && <p className="field-hint">Ник: 3–16 символов, латиница, цифры и подчёркивание.</p>}
        {error && <div className="form-error"><AlertCircle size={16} /><span>{error}</span></div>}
        <button className="button button-primary auth-submit" type="submit" disabled={pending}>{pending ? 'Подключаемся…' : mode === 'login' ? 'Войти в кабинет' : 'Создать аккаунт'}</button>
      </form>
      <p className="auth-footnote"><ShieldCheck size={14} /> Пароль передаётся только Auth API и не сохраняется на сайте.</p>
    </div>
  )
}

function SkinUploadPanel() {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const { token, skin, setSkin, refreshProfile } = useAuth()
  const [model, setModel] = useState<SkinModel>(skin?.model ?? 'classic')
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const { showToast } = useToast()
  const skinSource = previewUrl || resolveSkinUrl(skin?.url) || '/default-skin.png'

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  useEffect(() => {
    if (skin?.model) setModel(skin.model)
  }, [skin?.model])

  const onFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    setError('')
    if (file.type !== 'image/png') {
      setError('Поддерживаются только PNG-файлы.')
      event.target.value = ''
      return
    }
    if (file.size > MAX_SKIN_BYTES) {
      setError('Файл превышает 64 КБ. Выбери более лёгкий PNG.')
      event.target.value = ''
      return
    }

    let bitmap: ImageBitmap | null = null
    try {
      bitmap = await createImageBitmap(file)
      const size = `${bitmap.width}x${bitmap.height}`
      if (!ALLOWED_SKIN_SIZES.has(size)) {
        throw new Error(`Размер ${size} не подходит. Нужен 64×64, 64×32 или 128×128.`)
      }
      const bytes = new Uint8Array(await file.arrayBuffer())
      const signature = [137, 80, 78, 71, 13, 10, 26, 10]
      if (!signature.every((value, index) => bytes[index] === value)) throw new Error('Файл повреждён или не является PNG.')
      const localUrl = URL.createObjectURL(file)
      setPreviewUrl((previous) => {
        if (previous) URL.revokeObjectURL(previous)
        return localUrl
      })
      setUploading(true)
      if (!token) throw new Error('Сессия завершена. Войди в аккаунт снова.')
      let binary = ''
      for (let offset = 0; offset < bytes.length; offset += 0x8000) {
        binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000))
      }
      const base64 = btoa(binary)
      const result = await authApi.uploadSkin(token, base64, model)
      setSkin({ url: result.url, model: result.model, sizeBytes: result.sizeBytes })
      setPreviewUrl(null)
      URL.revokeObjectURL(localUrl)
      await refreshProfile()
      showToast('Скин обновлён')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : getApiErrorMessage(reason))
    } finally {
      bitmap?.close()
      setUploading(false)
      event.target.value = ''
    }
  }

  const reset = async () => {
    if (!token) return
    setError('')
    setUploading(true)
    try {
      await authApi.resetSkin(token)
      setPreviewUrl((previous) => { if (previous) URL.revokeObjectURL(previous); return null })
      setSkin(null)
      showToast('Скин сброшен')
      await refreshProfile()
    } catch (reason) {
      setError(getApiErrorMessage(reason))
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="glass-panel skin-management">
      <div className="skin-management-heading"><div><span className="section-overline">ОБРАЗ ПЕРСОНАЖА</span><h3>Твой скин</h3></div><span className="skin-size-note">PNG · до 64 КБ</span></div>
      <div className="skin-preview-frame"><SkinViewerCanvas skinUrl={skinSource} model={model} /><span className="skin-preview-caption">Перетащи модель мышью, чтобы повернуть</span></div>
      <div className="model-switch" aria-label="Модель скина">
        <button type="button" className={model === 'classic' ? 'active' : ''} onClick={() => setModel('classic')}>Classic</button>
        <button type="button" className={model === 'slim' ? 'active' : ''} onClick={() => setModel('slim')}>Slim</button>
      </div>
      <div className="skin-upload-actions"><button className="button button-primary" onClick={() => inputRef.current?.click()} disabled={uploading}><CloudUpload size={16} />{uploading ? 'Обновляем…' : 'Загрузить PNG'}</button><button className="button button-soft" onClick={() => void reset()} disabled={uploading || !skin}> <RotateCcw size={15} />Сбросить</button></div>
      <input ref={inputRef} type="file" accept="image/png" onChange={onFile} hidden />
      <p className="skin-format-hint">Размеры: 64×64, 64×32 или 128×128. После проверки скин появится в профиле и игре.</p>
      {error && <div className="form-error skin-error"><AlertCircle size={15} /><span>{error}</span></div>}
    </div>
  )
}

function PlayerProfile() {
  const { user, skin, signOut } = useAuth()
  if (!user) return null
  return (
    <div className="cabinet-profile">
      <Reveal>
        <div className="glass-panel profile-banner"><div className="profile-banner-glow" /><SkinAvatar username={user.username} version={skin?.updatedAt ?? 'default'} className="profile-avatar" /><div className="profile-identity"><span className="section-overline">ПРОФИЛЬ ИГРОКА</span><h2>{user.username}</h2><span className="role-chip"><ShieldCheck size={13} />{getRoleLabel(user.role)}</span></div><div className="profile-session"><span className="server-dot" />Сессия активна</div></div>
      </Reveal>
      <div className="cabinet-grid"><Reveal><SkinUploadPanel /></Reveal><Reveal delay={0.08}><div className="glass-panel profile-info-card"><span className="section-overline">ДАННЫЕ ПЕРСОНАЖА</span><h3>Сведения</h3><div className="profile-info-row"><span>Игровой ник</span><strong>{user.username}</strong></div><div className="profile-info-row"><span>Роль</span><strong>{getRoleLabel(user.role)}</strong></div><div className="profile-info-row"><span>Скин</span><strong>{skin ? skin.model === 'slim' ? 'Slim' : 'Classic' : 'Стандартный'}</strong></div><div className="profile-info-row"><span>Размер файла</span><strong>{skin?.sizeBytes ? `${(skin.sizeBytes / 1024).toFixed(1)} КБ` : '—'}</strong></div><div className="profile-note"><Sparkles size={16} /><p>Персонаж один и тот же для сайта и сервера. Загрузи скин, чтобы другие игроки увидели твой образ.</p></div><button className="button button-soft signout-button" onClick={signOut}><LogOut size={16} />Выйти из аккаунта</button></div></Reveal></div>
    </div>
  )
}

export function CabinetPage() {
  const { user, loading } = useAuth()
  return (
    <div className="page-width inner-page cabinet-page">
      <Reveal><div className="page-intro"><span className="section-overline"><UserRound size={14} /> ЛИЧНЫЙ КАБИНЕТ</span><h1>Твой персонаж</h1><p>Управляй аккаунтом и внешностью, которая будет сопровождать тебя в Айнкраде.</p></div></Reveal>
      {loading ? <div className="glass-panel loading-panel auth-loading"><div className="loading-orbit" /><strong>Проверяем сессию…</strong><span>Связываемся с Auth API</span></div> : user ? <PlayerProfile /> : <div className="auth-layout"><Reveal><div className="auth-side-note"><span className="auth-side-number">01 / ИГРОК</span><h2>Войди в систему, чтобы продолжить своё приключение.</h2><p>Аккаунт нужен для личного профиля и загрузки собственного скина. Данные профиля синхронизируются с сервером авторизации.</p><div className="auth-side-perk"><Check size={15} />Собственный игровой ник</div><div className="auth-side-perk"><Check size={15} />Скин в игре и на сайте</div><div className="auth-side-perk"><Check size={15} />Единый профиль AnireilSAO</div><Link to="/rules" className="text-link">Перед регистрацией прочитай правила</Link></div></Reveal><Reveal delay={0.08}><AuthForm /></Reveal></div>}
    </div>
  )
}
