function Background() {
  return (
    <>
      <div className="pointer-events-none absolute -left-32 top-[-120px] h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#ff4d4d] via-[#ff9f43] to-[#ffd93d] opacity-40 blur-3xl" />
      <div className="pointer-events-none absolute right-[-120px] top-[120px] h-[520px] w-[520px] rounded-full bg-gradient-to-br from-[#4d8dff] via-[#9b59ff] to-[#3dd9ff] opacity-40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-200px] left-[35%] h-[480px] w-[480px] rounded-full bg-gradient-to-br from-[#1abc9c] via-[#2ecc71] to-[#a3ff52] opacity-30 blur-3xl" />
    </>
  )
}

export default Background
