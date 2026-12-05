# LG 55QNED85ASG

webOS 25, firmware 33.31.75 según el último estado registrado. Se instalaron Homebrew Channel, CleanYourTV y dos variantes de Xuper. La referencia operativa completa y cronológica se conserva localmente en `../ESTADO-TV.md`; la memoria y sus restricciones siguen en `../MEMORY.md`.

## Fuentes y trabajos

- [SlopBro](https://github.com/throwaway96/slopbro), revisión `21023d56ca424607bb03d2939609cc658c655fc7`; código AGPL-3.0. La copia local conserva su licencia.
- [Homebrew Channel 0.7.3](https://github.com/webosbrew/webos-homebrew-channel/tree/v0.7.3) y [CleanYourTV 1.6.12](https://github.com/lasharor/cleanyourtv-WebOS/releases/tag/v1.6.12).
- [XuperTV-webOS](https://github.com/Not-Yitan/XuperTV-webOS), revisión `c8de66df0eb608521248353b5615c736c50991af`, y [Hydra 3.1.102](https://github.com/cristianco7/XUPER-HYDRA-PORT-WEBOS/releases/tag/v3.1.102).

`local/` preserva las herramientas y revisiones originales en su disposición relativa; contiene datos privados y no se publica. Sus scripts incluyen instalaciones, cambios y direcciones antiguas: no ejecutarlos sin revisarlos. La documentación de recuperación del proxy está en `local/xuper-review/PARCHE.md`.

Win Sports+ se confirmó con imagen y sonido tras el parche de transporte y rutas HLS. Su proxy activo tiene SHA-256 `59669ac7f99c89f26f03f06e01e9bc7d793573d88104521162310e245911a9fc`. La carpeta `local/xuper-review/patched/` incluye experimentos posteriores y **no representa una instalación aprobada**. No desplegarla ni ejecutar `update_xuper_hls.py` automáticamente.

La señal Directv Sports PC examinada era 8K, superior a la capacidad 4K del TV. Por preferencia del usuario se documenta la incompatibilidad sin intentar convertir ni transcodificar. El código 4 por sí solo no demuestra una causa por resolución.

## Pruebas locales

Desde la raíz de este proyecto, con Node disponible, la suite de referencia se ejecuta con `$env:XUPER_SERVICE_DIR=(Resolve-Path 'LG-55QNED85ASG/local/xuper-review/patched').Path; node LG-55QNED85ASG/local/xuper-review/proxy-regression.test.cjs`. Esta suite usa el experimento local sin desplegarlo y no prueba el proxy realmente instalado. Con el paquete original, las pruebas fallan como línea base. No se ha probado el TV durante esta reorganización.
