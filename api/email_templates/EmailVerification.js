export default (name, verifyUrl) => `
  <div style="font-family:Arial,sans-serif;line-height:1.5;color:#333;">
    <h2>Hi ${name},</h2>
    <p>Thanks for registering! Please verify your email address by clicking the link below:</p>
    <a href="${verifyUrl}" 
       style="display:inline-block;padding:10px 20px;background-color:#4CAF50;color:#fff;
              text-decoration:none;border-radius:5px;margin-top:10px;">
      Verify Email
    </a>
    <p>If you didn’t request this, you can safely ignore this email.</p>
    <p>— The Team</p>
  </div>
`;
