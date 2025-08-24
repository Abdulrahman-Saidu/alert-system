import AfricasTalking from "africastalking";

const africastalking = AfricasTalking({
  apiKey:
    "atsk_614b8ed0bab0bc7a046554223c4e6bf66388976aaecfa25d343e6837d0b5ae8600501ed4",
  username: "sandbox",
});

const sms = africastalking.SMS;

const simulatorNumbers = ["+2349168679607","+2347066156564"];

async function sendBulkSMS({ lga, alertType, message }) {
  const finalMessage = `ALERT (${alertType || "General"} - ${lga}): ${message}`;

  try {
    const result = await sms.send({
      to: simulatorNumbers,
      message: finalMessage,
      from: "Climax",
    });

    console.log("Emergency alert sent:", result);
    return result;
  } catch (error) {
    console.error("Error sending bulk SMS:", error);
    throw error;
  }
}

export default sendBulkSMS;
