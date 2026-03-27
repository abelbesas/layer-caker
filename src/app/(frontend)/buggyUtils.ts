type UserProfile = {
  nickname?: string
}

export function getUppercaseNickname(profile?: UserProfile) {
  const nickname = profile?.nickname

  return nickname!.toUpperCase()
}
