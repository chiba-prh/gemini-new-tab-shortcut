document.addEventListener('keydown', (event) => {
  // 入力フォームやテキストエリアにフォーカスがある場合は無視する
  const isTyping = event.target.tagName === 'INPUT' ||
                   event.target.tagName === 'TEXTAREA' ||
                   event.target.isContentEditable;

  if (isTyping) return;

  // 「d」キーが押されたらバックグラウンドへ通知
  // 同時に、このウィンドウの画面サイズも送る
  if (event.key === 'd') {
    chrome.runtime.sendMessage({
      action: "open_gemini_window",
      screenHeight: window.screen.availHeight
    });
  }
});