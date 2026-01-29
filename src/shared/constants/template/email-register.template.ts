export const htmlTemplateRegister = (firstName: string, otp: string) => `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <title>Bienvenue sur UI TEST TASK</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f8f8f8;
        color: #333;
        padding: 20px;
      }
      .container {
        max-width: 600px;
        margin: auto;
        background-color: #fff;
        border-radius: 10px;
        padding: 30px;
        text-align: center;
        box-shadow: 0 0 10px rgba(0,0,0,0.1);
      }
      h1 {
        color: #0a6ebd;
      }
      .otp {
        font-size: 24px;
        font-weight: bold;
        color: #ff5722;
        margin: 20px 0;
      }
      .footer {
        margin-top: 30px;
        font-size: 12px;
        color: #999;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h1>Bienvenue sur UI TEST TASK, ${firstName} !</h1>
      <p>Merci de rejoindre UI TEST TASK, votre application pour commander et recevoir vos matériaux rapidement au Congo.</p>
      <p>Voici votre code de confirmation :</p>
      <div class="otp">${otp}</div>
      <p>Ne partagez ce code avec personne.</p>
      <div class="footer">
        &copy; 2026 UI TEST TASK. Tous droits réservés.
      </div>
    </div>
  </body>
</html>
`;
export const htmlTemplateCreateUserAdmin = (
  firstName: string,
  tempPassword: string,
) => `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <title>Bienvenue sur UI TEST TASK</title>
    <style>
      body { font-family: Arial, sans-serif; background-color: #f8f8f8; color: #333; padding: 20px; }
      .container { max-width: 600px; margin: auto; background-color: #fff; border-radius: 10px; padding: 30px; text-align: center; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
      h1 { color: #0a6ebd; }
      .password { font-size: 24px; font-weight: bold; color: #ff5722; margin: 20px 0; }
      .footer { margin-top: 30px; font-size: 12px; color: #999; }
    </style>
  </head>
  <body>
    <div class="container">
      <h1>Bienvenue sur UI TEST TASK, ${firstName} !</h1>
      <p>Ce compte a été créé par un administrateur UI TEST TASK.</p>
      <p>Votre mot de passe temporaire est :</p>
      <div class="password">${tempPassword}</div>
      <p>Nous vous recommandons de le changer dès votre première connexion.</p>
      <p>Ne partagez ce mot de passe avec personne.</p>
      <div class="footer">
        &copy; 2026 UI TEST TASK. Tous droits réservés.
      </div>
    </div>
  </body>
</html>
`;
export const htmlTemplateForgotPassword = (firstName: string, otp: string) => `
<h1>Réinitialisation de votre mot de passe, ${firstName}</h1>
<p>Voici votre code de vérification :</p>
<div style="font-size:24px; font-weight:bold; color:#ff5722;">${otp}</div>
<p>Ne partagez ce code avec personne.</p>
`;
export const htmlTemplateResetPassword = (firstName: string) => `
<h1>Votre mot de passe a été réinitialisé, ${firstName}</h1>
<p>Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.</p>
<p>Merci de rester prudent et de ne pas partager vos identifiants.</p>
`;
export const htmlTemplateChangeEmail = (firstName: string, otp: string) => `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <title>Confirmation de votre nouvel email UI TEST TASK</title>
    <style>
      body { font-family: Arial, sans-serif; background-color: #f8f8f8; color: #333; padding: 20px; }
      .container { max-width: 600px; margin: auto; background-color: #fff; border-radius: 10px; padding: 30px; text-align: center; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
      h1 { color: #0a6ebd; }
      .otp { font-size: 24px; font-weight: bold; color: #ff5722; margin: 20px 0; }
      .footer { margin-top: 30px; font-size: 12px; color: #999; }
    </style>
  </head>
  <body>
    <div class="container">
      <h1>Bonjour ${firstName},</h1>
      <p>Vous avez demandé à changer votre email sur UI TEST TASK.</p>
      <p>Pour confirmer ce changement, veuillez utiliser le code suivant :</p>
      <div class="otp">${otp}</div>
      <p>Ne partagez ce code avec personne.</p>
      <p>Si vous n'avez pas demandé ce changement, ignorez ce message.</p>
      <div class="footer">
        &copy; 2026 UI TEST TASK. Tous droits réservés.
      </div>
    </div>
  </body>
</html>
`;
