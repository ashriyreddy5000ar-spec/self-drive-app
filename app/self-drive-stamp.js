function stampCommand(input, now = new Date()) {
      const command = input.trim().toLowerCase();
      if (!["insert date", "insert time", "insert date and time"].includes(command)) return null;
      const pad = (value) => String(value).padStart(2, "0");
      const date = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
      const time = pad(now.getHours()) + ":" + pad(now.getMinutes());
      const text = command === "insert date" ? date : command === "insert time" ? time : date + " " + time;
      return { action: "type", text };
}

module.exports = { stampCommand };