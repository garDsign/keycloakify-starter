<#--
    The layout around every HTML mail of the login (Keycloak's own templates import this file and wrap their text
    in emailLayout). Old-school tables and inline styles on purpose: Outlook and Gmail.

    Which brand: Keycloak has one e-mail theme per realm and does not tell a template which client the mail is for,
    but the link in the mail carries it (client_id=...). A client listed in theme.properties' yourgrowClients gets
    the yourgrow look; every other mail, and one without a link, gets garDsign's.

    The garDsign look follows the mails made in garDnxt-Admin's mail builder: a white card on light grey, a dark
    green header with the logo and a dark green footer with the year. On purpose without that footer's Helpcenter
    button and social icons: these mails are about one thing, the link.
-->
<#function brandOf link>
    <#list ((properties.yourgrowClients)!"")?split(",") as client>
        <#local id = client?trim>
        <#if id?has_content && (link?contains("client_id=" + id + "&") || link?ends_with("client_id=" + id))>
            <#return "yourgrow">
        </#if>
    </#list>
    <#return "gardsign">
</#function>

<#macro emailLayout>
<#local brand = brandOf(link!"")>
<#if brand == "yourgrow">
<@yourgrowLayout><#nested></@yourgrowLayout>
<#else>
<@gardsignLayout><#nested></@gardsignLayout>
</#if>
</#macro>

<#macro gardsignLayout>
<#local font = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
<#local green = "#162c21">
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="x-apple-disable-message-reformatting" />
<title>garDsign</title>
<!--[if mso]>
<style type="text/css">body,table,td,a{font-family:Arial,Helvetica,sans-serif !important;}</style>
<![endif]-->
<style type="text/css">
  body { margin:0; padding:0; width:100% !important; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
  img { border:0; outline:none; text-decoration:none; -ms-interpolation-mode:bicubic; }
  table { border-collapse:collapse !important; }
  .mail-text p { margin:0 0 12px; }
  .mail-text a { color:#15803d; font-weight:600; }
  @media only screen and (max-width:480px) {
    .mail-pad { padding-left:16px !important; padding-right:16px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f4f5f7;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f4f5f7" style="background-color:#f4f5f7;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:8px;overflow:hidden;font-family:${font};color:#1f2937;">
<tr><td bgcolor="${green}" style="background-color:${green};padding:24px 24px;">
  <img src="https://img.mailinblue.com/3014244/images/content_library/original/6970feca0940a0914c288db2.png" alt="garDsign" width="139" style="display:block;width:139px;max-width:100%;height:auto;border:0;" />
</td></tr>
<tr><td class="mail-pad mail-text" style="padding:28px 24px 20px;font-family:${font};font-size:15px;line-height:1.6;color:#1f2937;text-align:left;">
<#nested>
</td></tr>
<tr><td bgcolor="${green}" class="mail-pad" style="background-color:${green};padding:20px 24px;font-family:Arial, Helvetica, sans-serif;font-size:14px;line-height:1.6;color:#888888;text-align:left;">
  &copy; ${.now?string("yyyy")} garDsign
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>
</#macro>

<#macro yourgrowLayout>
<html>
<head>
  <title>yourgrow</title>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    body { margin: 0 !important; padding: 0 !important; }
    a { color: #2D4137; font-weight: bold; }
  </style>
</head>
<body style="margin:0; padding:0; background-color:#ffffff;">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0; padding:0; font-family: Helvetica, Arial, sans-serif; font-size: 16px; line-height: 1.5;">
  <tr>
    <td align="center">
      <table cellpadding="0" cellspacing="0" border="0" width="600" style="width:600px; max-width:100%;">
        <tr>
          <td style="background-color: #2D4137; padding: 16px 25px;">
            <span style="color:#ffffff; font-size: 22px; font-weight: bold;">yourgrow</span>
          </td>
        </tr>
        <tr>
          <td style="background-color: #E5DDD2; color: #353535; padding: 40px 25px;">
            <#nested>
          </td>
        </tr>
        <tr>
          <td align="center" style="background-color: #162C21; color: #ffffff; padding: 12px 25px; font-size: 13px;">
            &copy; ${.now?string("yyyy")} yourgrow
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>
</#macro>
