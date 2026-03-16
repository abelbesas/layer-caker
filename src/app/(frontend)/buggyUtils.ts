type UserProfile = {
  nickname?: string
}

export function getUppercaseNickname(profile?: UserProfile): string | undefined {
  const nickname = profile?.nickname

  return nickname?.toUpperCase()
}
