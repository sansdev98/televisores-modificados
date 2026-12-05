# Samsung UN49RU7300KXZL

Tizen 5.0 y firmware T-MSLUABC-1510.0 según el registro del 4 de diciembre de 2026. El estado completo, los paquetes firmados y las copias de recuperación se conservan en `local/ESTADO.md` y `local/`; no se publican. La carpeta original `G:\Samsung-Xuper` permanece intacta.

## Fuentes y cambios

La adaptación parte de [XuperTV-Samsung-Tizen](https://github.com/CLGxA/XuperTV-Samsung-Tizen), revisión `bcc1bea6d3ed168851268b87e1536ac4ae09c026`; se contrastó la activación con [Hydra para webOS](https://github.com/cristianco7/XUPER-HYDRA-PORT-WEBOS) 3.1.102. Las licencias del código y de node-forge incluido en el servicio se conservan en `licencias/`; no abarcan necesariamente imágenes, logotipos u otros recursos de terceros.

Los cambios locales incluyen servicios limitados a loopback, navegación, recuperación de errores y adaptación de activación. La última prueba en el equipo devolvió 38 categorías, 30 canales y una señal resuelta; todavía faltaban la confirmación de imagen y sonido y la persistencia tras reiniciar. El código original desactiva la verificación TLS y esa situación no se corrigió aquí.

## Pruebas

Las ocho pruebas en `pruebas/` usan Node y simulaciones locales, sin conectar al televisor ni llamar a servicios remotos. Requieren `codigo/js/app.js` y `codigo/service/tizen-service.js`, instantáneas de los dos archivos modificados. Son solo parte del paquete y no constituyen por sí solos una aplicación instalable. Desde PowerShell:

```powershell
Get-ChildItem Samsung-UN49RU7300KXZL/pruebas/*.cjs | ForEach-Object { node $_.FullName }
```

Las pruebas de activación y catálogo reales conservadas en `local/` acceden a servicios externos y no forman parte de esta comprobación. No ejecutar instaladores ni paquetes firmados durante la revisión.
