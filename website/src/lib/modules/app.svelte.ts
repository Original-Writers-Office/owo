export const GlobalIconography = {
  'Community Guidelines': "material-symbols:nature-people-rounded",
  'Publishing Guidelines': "material-symbols:publish-sharp",
  'Content Rules': "material-symbols:rule",
  'Privacy Policy': "material-symbols:shield",
  
  'Create': "material-symbols:add",
  'Profile': "material-symbols:person",
  'Dashboard': "material-symbols:dashboard",
  'Analytics': "material-symbols:analytics",
  'Your Novels': "material-symbols:book-2-rounded",
}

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
