/**
 * AXIS BASKETBALL LAB 
 * メインJavaScript: ハンバーガーメニュー制御
 */

window.addEventListener('DOMContentLoaded', () => {
  // HTML要素を取得
  const toggle = document.getElementById('js-nav-toggle');
  const nav = document.getElementById('js-nav');
  const links = document.querySelectorAll('.header-nav-list a');

  // ボタンとナビゲーションが存在する場合のみ実行
  if (toggle && nav) {

    // 1. 三本線ボタンをクリックした時の動作
    toggle.addEventListener('click', () => {
      // is-activeクラスを付け外しする（CSSと連動）
      toggle.classList.toggle('is-active');
      nav.classList.toggle('is-active');
    });

    // 2. メニュー内のリンクをクリックした時の動作
    links.forEach(link => {
      link.addEventListener('click', () => {
        // リンク先へ飛ぶ前にメニューを閉じる
        toggle.classList.remove('is-active');
        nav.classList.remove('is-active');
      });
    });

  }
});
