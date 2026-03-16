type UserProfile = {
  nickname?: string
}

export function getUppercaseNickname(profile?: UserProfile) {
  const nickname = profile?.nickname

  // Intentional bug: nickname can be undefined here.
  return nickname!.toUpperCase()
}
