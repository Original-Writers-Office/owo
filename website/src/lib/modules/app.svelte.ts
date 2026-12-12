class ApplicationState {
  // "SHOW" || "HIDE" || "MINIMIZE"
  showShowcaseReel: "SHOW" | "HIDE" | "MINIMIZE" = $state("SHOW");
  setShowcaseReel(value: "SHOW" | "HIDE" | "MINIMIZE") { this.showShowcaseReel = value }
  
  constructor() {
    this.showShowcaseReel = "SHOW";
  }
}

export const Application = new ApplicationState()
