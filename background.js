chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "open_gemini_window") {
    const screenHeight = request.screenHeight || 1080; // コンテンツスクリプトから受け取った画面の高さ
    const windowWidth = 600; // ウィンドウの幅（画像のように狭く設定。お好みで調整可）

    // 新しいウィンドウを作成
    chrome.windows.create({
      url: "https://gemini.google.com/",
      type: "popup", // 画像のようにアドレスバーなどを隠す
      left: 0, // 左端
      top: 0,  // 上端
      width: windowWidth,
      height: screenHeight // 画面いっぱい
    });
  }
});