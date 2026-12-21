<?php
// Sadece POST ile gelen istekleri kabul et
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html");
    exit;
}

// Boşlukları temizle
$ad = trim($_POST["ad"] ?? "");
$eposta = trim($_POST["eposta"] ?? "");
$mesaj = trim($_POST["mesaj"] ?? "");

// Sunucu tarafında da kontrol et
$gecerli = $ad !== "" && $mesaj !== "" && filter_var($eposta, FILTER_VALIDATE_EMAIL);

if ($gecerli) {
    // Her kayıt tek satır olsun
    $satir = date("d.m.Y H:i") . " | $ad | $eposta | $mesaj";
    $satir = str_replace(["\r", "\n"], " ", $satir);
    $kaydedildi = file_put_contents("kayitlar.txt", $satir . PHP_EOL, FILE_APPEND | LOCK_EX);
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Form sonucu</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
<main>
  <section>
    <?php if ($gecerli && $kaydedildi !== false): ?>
      <h2>Mesajınız alındı</h2>
      <p><strong>Ad soyad:</strong> <?= htmlspecialchars($ad) ?></p>
      <p><strong>E-posta:</strong> <?= htmlspecialchars($eposta) ?></p>
      <p><strong>Mesaj:</strong> <?= htmlspecialchars($mesaj) ?></p>
    <?php else: ?>
      <h2>Mesaj gönderilemedi</h2>
      <p>Bilgileri kontrol edip tekrar deneyin.</p>
    <?php endif; ?>
    <a class="btn" href="index.html">Ana sayfaya dön</a>
  </section>
</main>
</body>
</html>
