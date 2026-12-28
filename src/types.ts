export type SkinModel = 'classic' | 'slim'

export interface ManifestMod {
  id?: string
  name: string
  version?: string
  url?: string
  sha256?: string
  required?: boolean
  description?: string
  category?: string
  default_enabled?: boolean
}

export interface LauncherManifest {
  minecraft?: string
  fabric_loader?: string
  server_ip?: string
  launcher_version?: string
  launcher_download_url?: string
  mods?: ManifestMod[]
  optional_mods?: ManifestMod[]
}

export interface PublicUser {
  id: string
  username: string
  role: string
  createdAt?: string
}

export interface UserSkin {
  url: string
  model: SkinModel
  sizeBytes?: number
  updatedAt?: string
}

export interface MeResponse {
  user: PublicUser
  skin: UserSkin | null
}

export interface AuthResponse {
  token: string
  user: PublicUser
}

export type ThemeMode = 'day' | 'night'
export type ThemePreference = 'auto' | ThemeMode
