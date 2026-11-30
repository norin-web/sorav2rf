// Every brand / app fact lives here; pages only read from this file.
// Claims follow the operator's Privacy Policy and Terms of Use and the app's own screens.

export const site = {
  brand: "Sora",
  email: "robertapple@firservisi.it.com",
  year: new Date().getFullYear(),
  operator: "FIR SERVISI j.d.o.o.",
  address: "Filipci 3, 10000 Zagreb, Hrvatska",
  url: "https://sora-ai.click/",
};

export const app = {
  id: "6812711198",
  url: "https://apps.apple.com/app/id6812711198",
  // Not live in the App Store yet (iTunes lookup returns 0 results, 2026-11-30):
  // iOS version, size, languages and rating are not shown until it is.
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/app", label: "App" },
  { to: "/about", label: "About" },
  { to: "/support", label: "Support" },
  { to: "/contact", label: "Contact" },
];

// Template names as they appear in the app.
export const templates = [
  { img: "/images/tpl-frog.webp", name: "Frog Analyst" },
  { img: "/images/tpl-croc.webp", name: "Croc DJ" },
  { img: "/images/tpl-polar.webp", name: "Polar Laundry" },
  { img: "/images/tpl-giraffe.webp", name: "Giraffe Books" },
];

// Terms of Use §2 "What the Application Does".
export const features = [
  { icon: "palette", title: "Creative styles", text: "Built-in styles that set the look of the video for you." },
  { icon: "frame", title: "Three formats", text: "1:1, 16:9 or 4:3, chosen with the button right under the prompt." },
  { icon: "refresh", title: "Another take", text: "Tap Create another on the result screen to try the idea again." },
  { icon: "pencil", title: "Edit the prompt", text: "Change or copy the prompt right under the finished video." },
  { icon: "heart", title: "Favorites", text: "Mark the videos you like best." },
  { icon: "download", title: "Save to Photos", text: "Download a finished video to your photo library." },
  { icon: "share", title: "Share", text: "Send a video through iOS to the app or person you choose." },
  { icon: "trash", title: "Select and delete", text: "Pick several videos in History and remove them together." },
];

export const modes = [
  {
    img: "/images/tpl-florist.webp",
    title: "Image to Video",
    text: "Choose a photo from your library or take one with the camera, add a few words, and the picture starts to move.",
    meta: "From a photo",
  },
  {
    img: "/images/tpl-croc.webp",
    title: "Text to Video",
    text: "Write what happens in the scene (the place, the light, the mood) and Sora turns it into a video.",
    meta: "From words",
  },
  {
    img: "/images/tpl-polar.webp",
    title: "Templates",
    text: "Browse Viral, Sport and Holidays and tap + on any card to start from a ready idea.",
    meta: "Ready ideas",
  },
  {
    img: "/images/tpl-frog.webp",
    title: "Prompt enhancer",
    text: "Short on words? One tap expands your idea into a full prompt and puts it back in the text field.",
    meta: "One tap",
  },
];

export const flow = {
  inputs: [
    { icon: "type", label: "Text prompt" },
    { icon: "image", label: "Photo library" },
    { icon: "camera", label: "Camera" },
    { icon: "layout", label: "Template" },
  ],
  outputs: [
    { icon: "library", label: "History" },
    { icon: "heart", label: "Favorites" },
    { icon: "download", label: "Save to Photos" },
    { icon: "share", label: "Share" },
  ],
};

export const facts = [
  { n: "2", label: "ways to create" },
  { n: "3", label: "video formats" },
  { n: "0", label: "accounts needed" },
];

export const steps = [
  { tag: "App Store", title: "Get the app", text: "Download Sora on your iPhone. There is no sign-up: the app works without an account." },
  { tag: "Image or Text", title: "Pick a mode", text: "Switch between Image to Video and Text to Video at the top of the create screen." },
  { tag: "Prompt", title: "Describe the scene", text: "Type your idea, choose a format, or let the enhancer write the details for you." },
  { tag: "Create Video", title: "Make it move", text: "Tap Create Video. The finished clip lands in History, ready to save or share." },
];

export const privacyPoints = [
  "No account or login, nothing to sign up for",
  "Videos and history are kept in the app on your iPhone",
  "A prompt and, for Image to Video, one photo go to AI providers when you create a video; the enhancer sends only the prompt",
  "Delete one video, or select them all and delete together",
  "Camera and Photos are used only when you choose them",
];

export const appScreens = [
  { img: "/images/home.webp", title: "Create", text: "The start screen, no sign-in first: Image to Video or Text to Video, the prompt box, the format button and Create Video." },
  { img: "/images/enhancing.webp", title: "Enhance", text: "Tap the enhancer next to the format button and your short prompt comes back as a detailed one." },
  { img: "/images/generating.webp", title: "Generate", text: "The progress screen walks through Preparing, Creating, Enhancing and Finalizing." },
  { img: "/images/result.webp", title: "Result", text: "Play the video with its prompt below it, then save it, share it or create another." },
  { img: "/images/history.webp", title: "History", text: "Every video stays in the app on your iPhone. Filter by All, Recent or mode, select and delete." },
];

export type Faq = { topic: string; q: string; a: string };

export const faq: Faq[] = [
  { topic: "Creating", q: "How do I make a video from text?", a: "Open the app, choose Text to Video at the top, describe the scene in the prompt box and tap Create Video. The more you say about the place, the light and the action, the closer the result." },
  { topic: "Creating", q: "How do I make a video from a photo?", a: "Choose Image to Video, add a photo from your library or take one with the camera, describe what should happen and tap Create Video." },
  { topic: "Creating", q: "What does the prompt enhancer do?", a: "It expands the text you typed into a more detailed prompt and puts it back in the prompt field, so you can read it and edit it before creating the video." },
  { topic: "Creating", q: "Which video formats can I choose?", a: "1:1, 16:9 or 4:3. Tap the format button under the prompt box (it shows 1:1 at first) and pick the one you need." },
  { topic: "Creating", q: "The video isn't what I imagined. What can I do?", a: "AI results can be unexpected or inaccurate. Add more detail to the prompt, try the enhancer, or edit the prompt on the result screen and tap Create another." },
  { topic: "Photos & camera", q: "Why does the app ask for Camera and Photos access?", a: "Camera is used when you take a photo for Image to Video, Photos when you pick an existing image or save a finished video to your library. The app doesn’t continuously scan your photo library." },
  { topic: "Photos & camera", q: "I said no to a permission. How do I turn it on?", a: "Open the iPhone Settings app, find Sora and allow Camera or Photos there. Without it, the feature that needs it may not work." },
  { topic: "Library", q: "Where are my videos saved?", a: "In History, inside the app on your iPhone. A video you save to Photos becomes a separate copy in your photo library." },
  { topic: "Library", q: "How do I delete videos?", a: "Delete a video from its result screen, or open History, tap Select and choose the videos to remove. There's no single “clear all” button, but you can select every video and delete them together." },
  { topic: "Library", q: "What happens to my videos if I delete the app?", a: "iOS removes the app's storage together with its history. Videos you saved to Photos stay there until you delete them in the Photos app." },
  { topic: "Library", q: "How do I share a video?", a: "Use the share button on the result screen and pick a destination. Once a video leaves the app, the service or person you sent it to controls it." },
  { topic: "Privacy", q: "Do I need an account?", a: "No. Sora has no accounts or login." },
  { topic: "Privacy", q: "What is sent when I create a video?", a: "Your text prompt and, for Image to Video, the photo you chose are sent to third-party AI providers to generate the video. The enhancer sends only the prompt text. These providers may process and keep the data under their own policies; details are in the Privacy Policy." },
  { topic: "Privacy", q: "Is there an age limit?", a: "Yes, the app is intended for people aged 16 and older." },
];

export const homeFaq = [0, 2, 3, 7, 8, 11];

export const principles = [
  { icon: "user", title: "No account", text: "The app has no sign-up and no login. Open it and start creating." },
  { icon: "phone", title: "Your library stays local", text: "Videos, previews and history are kept in the app's storage on your iPhone." },
  { icon: "send", title: "Clear about what is sent", text: "When you create a video, the prompt and, for Image to Video, one photo go to third-party AI providers. The enhancer sends only the prompt text." },
];
