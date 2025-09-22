// Mở tất cả link ngoài trong tab mới
document.querySelectorAll('a[target="_blank"]').forEach(link => {
  link.addEventListener('click', () => {
    console.log("Mở liên kết: " + link.href);
  });
});
