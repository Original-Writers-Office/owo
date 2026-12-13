class ApplicationState {
  // "SHOW" || "HIDE" || "MINIMIZE"
  showShowcaseReel: "SHOW" | "HIDE" | "MINIMIZE" = $state("HIDE");
  setShowcaseReel(value: "SHOW" | "HIDE" | "MINIMIZE") { this.showShowcaseReel = value }

  sessionToken = $state("")
  setSessionToken(token: string): void {
    this.sessionToken = token;
  }

  user = $state({})
  
  constructor() {
    this.showShowcaseReel = "HIDE";
  }
}

export const Application = new ApplicationState()
