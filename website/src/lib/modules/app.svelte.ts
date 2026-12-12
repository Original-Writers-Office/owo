class ApplicationState {
  // "SHOW" || "HIDE" || "MINIMIZE"
  showShowcaseReel: "SHOW" | "HIDE" | "MINIMIZE" = $state("HIDE");
  setShowcaseReel(value: "SHOW" | "HIDE" | "MINIMIZE") { this.showShowcaseReel = value }
  
  constructor() {
    this.showShowcaseReel = "HIDE";
  }
}

export const Application = new ApplicationState()
