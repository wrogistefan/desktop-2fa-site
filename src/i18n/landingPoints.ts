import { languageCodes, type Language } from './index';

// Landing-only summaries: the full operational details remain in localized guides.
const points = {
  local: [
    ['Accounts and TOTP secrets in one encrypted local file.', 'You choose where the vault and its copies live.'],
    ['Konta i sekrety TOTP w jednym lokalnym, szyfrowanym pliku.', 'Samodzielnie wybierasz miejsce przechowywania sejfu i kopii.'],
    ['Konten und TOTP-Geheimnisse in einer lokalen verschlüsselten Datei.', 'Du bestimmst den Speicherort von Tresor und Kopien.'],
    ['Account e segreti TOTP in un file locale cifrato.', 'Scegli tu dove conservare archivio e copie.'],
    ['アカウントとTOTPの秘密鍵を、1つのローカル暗号化ファイルに保存。', '保管庫とコピーの保存先は自分で選択。'],
  ],
  offline: [
    ['Generate codes without an internet connection.', 'No automatic cloud or device sync; you manage encrypted copies.'],
    ['Generuj kody bez połączenia z internetem.', 'Bez automatycznej synchronizacji chmurowej i między urządzeniami; samodzielnie zarządzasz szyfrowanymi kopiami.'],
    ['Codes ohne Internetverbindung erzeugen.', 'Keine automatische Cloud- oder Gerätesynchronisierung; verschlüsselte Kopien verwaltest du selbst.'],
    ['Genera codici senza connessione internet.', 'Nessuna sincronizzazione automatica cloud o tra dispositivi: gestisci tu le copie cifrate.'],
    ['インターネット接続なしでコードを生成。', 'クラウド・端末間の自動同期はありません。暗号化コピーは自分で管理。'],
  ],
  backup: [
    ['Export an encrypted backup; restore to a new file.', 'Backups are manual. Keep the password and provider recovery codes safe.'],
    ['Eksportuj szyfrowaną kopię i przywracaj ją do nowego pliku.', 'Kopie są ręczne. Zadbaj o hasło i kody odzyskiwania usług.'],
    ['Verschlüsselte Sicherung exportieren und in einer neuen Datei wiederherstellen.', 'Backups sind manuell. Passwort und Wiederherstellungscodes sicher aufbewahren.'],
    ['Esporta un backup cifrato e ripristinalo in un nuovo file.', 'I backup sono manuali. Custodisci password e codici di recupero.'],
    ['暗号化バックアップを書き出し、新しいファイルに復元。', 'バックアップは手動です。パスワードとリカバリーコードを安全に管理。'],
  ],
  qr: [
    ['Import a PNG/JPEG or paste a clipboard image. Decoding stays local.', 'Review the account; save with your vault password.', 'No camera or automatic capture. HOTP and batch/migration QR codes are unsupported.'],
    ['Importuj PNG/JPEG lub wklej obraz ze schowka. Odczyt odbywa się lokalnie.', 'Sprawdź konto i zapisz je hasłem sejfu.', 'Bez kamery i automatycznego przechwytywania. HOTP i zbiorcze/migracyjne kody QR są nieobsługiwane.'],
    ['PNG/JPEG importieren oder Zwischenablagebild einfügen. Decodierung erfolgt lokal.', 'Konto prüfen und mit dem Tresorpasswort speichern.', 'Keine Kamera oder automatische Aufnahme. HOTP und Sammel-/Migrations-QR-Codes werden nicht unterstützt.'],
    ['Importa PNG/JPEG o incolla un’immagine dagli appunti. Decodifica locale.', 'Controlla l’account e salva con la password dell’archivio.', 'Nessuna fotocamera o acquisizione automatica. QR HOTP e di migrazione multipla non supportati.'],
    ['PNG/JPEGまたはクリップボード画像を取り込み、ローカルで読み取り。', '内容を確認し、保管庫のパスワードで保存。', 'カメラや自動キャプチャは使いません。HOTPと一括・移行用QRは非対応。'],
  ],
  restore: [
    ['Export the encrypted vault to a separate new file.', 'Restore while locked; existing files are never replaced. Unlock with the backup password.', 'Back up manually. Keep copies separately and safeguard your password and provider recovery codes.'],
    ['Eksportuj szyfrowany sejf do osobnego, nowego pliku.', 'Przywracaj po zablokowaniu; istniejące pliki nie są zastępowane. Otwórz kopię jej hasłem.', 'Twórz kopie ręcznie i przechowuj oddzielnie. Zadbaj o hasło i kody odzyskiwania usług.'],
    ['Verschlüsselten Tresor in eine separate neue Datei exportieren.', 'Gesperrt wiederherstellen; bestehende Dateien bleiben erhalten. Mit dem Backup-Passwort entsperren.', 'Manuell sichern, Kopien getrennt aufbewahren. Passwort und Wiederherstellungscodes sicher verwahren.'],
    ['Esporta l’archivio cifrato in un nuovo file separato.', 'Ripristina mentre è bloccato; i file esistenti non vengono sostituiti. Apri con la password del backup.', 'Esegui backup manuali, conserva copie separate e custodisci password e codici di recupero.'],
    ['暗号化保管庫を、別の新しいファイルに書き出し。', 'ロック中に復元。既存ファイルは置換せず、バックアップのパスワードで解除。', '手動でバックアップし、コピーを別の場所に保管。パスワードとリカバリーコードも安全に管理。'],
  ],
  cli: [
    ['Manage accounts and generate codes from the terminal; use JSON output in scripts.', 'Windows, macOS and Linux. Separate Python 3.11+ package; not bundled with the Windows app.'],
    ['Zarządzaj kontami i generuj kody w terminalu; używaj wyniku JSON w skryptach.', 'Windows, macOS i Linux. Osobny pakiet Python 3.11+, poza instalatorem aplikacji Windows.'],
    ['Konten verwalten und Codes im Terminal erzeugen; JSON-Ausgabe für Skripte.', 'Windows, macOS und Linux. Separates Python-3.11+-Paket, nicht im Windows-Installer enthalten.'],
    ['Gestisci account e genera codici dal terminale; usa l’output JSON negli script.', 'Windows, macOS e Linux. Pacchetto Python 3.11+ separato, non incluso nell’app Windows.'],
    ['端末からアカウント管理とコード生成。スクリプト向けJSON出力に対応。', 'Windows・macOS・Linux向け。Python 3.11以降の別パッケージで、Windowsアプリには同梱されません。'],
  ],
  api: [
    ['Use the local Python API for automation and integrations.'],
    ['Korzystaj z lokalnego API Python do automatyzacji i integracji.'],
    ['Nutze die lokale Python-API für Automatisierung und Integrationen.'],
    ['Usa l’API Python locale per automazioni e integrazioni.'],
    ['ローカルのPython APIで自動化と連携に対応。'],
  ],
} as const;

export const landingPoints = (lang: Language) => (key: keyof typeof points) => points[key][languageCodes.indexOf(lang)];
