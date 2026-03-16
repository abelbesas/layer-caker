type UserProfile = {
  nickname?: string
}

export function getUppercaseNickname(
  profile?: UserProfile
): string | undefined {
  return profile?.nickname?.toUpperCase()
}
