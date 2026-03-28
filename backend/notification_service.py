import smtplib
from email.mime.text import MIMEText
from typing import List

from .config import SMTP_SERVER, SMTP_PORT, SMTP_USER, SMTP_PASSWORD


class NotificationService:
    def __init__(self):
        self.skipped = []
        # keep a simple log file
        self.log_file = "skipped_tracks.log"

    def log_skipped(self, title: str):
        self.skipped.append(title)
        try:
            with open(self.log_file, "a", encoding="utf-8") as f:
                f.write(title + "\n")
        except Exception:
            pass

    def get_skipped(self) -> List[str]:
        return self.skipped

    def send_email(self, to_address: str):
        if not SMTP_SERVER or not SMTP_USER or not SMTP_PASSWORD:
            # configuration missing
            return False
        if not self.skipped:
            return True
        body = "The following songs could not be mapped between platforms:\n" + "\n".join(self.skipped)
        msg = MIMEText(body)
        msg["Subject"] = "Blended playlist - unmapped tracks"
        msg["From"] = SMTP_USER
        msg["To"] = to_address

        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(SMTP_USER, SMTP_PASSWORD)
        server.send_message(msg)
        server.quit()
        return True
