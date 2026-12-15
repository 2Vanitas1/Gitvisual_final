/*
  DATOS DE LA PAGINA DE TECNOLOGIAS
  Aqui se editaran las herramientas. No hace falta tocar el resto del codigo.

  Campos de cada herramienta:
    name   -> nombre que se muestra
    slug   -> identificador corto (sin espacios ni tildes)
    icon   -> URL o ruta del logo. Si va vacio o falla, sale un cuadrito con iniciales
    status -> "base" (por defecto), "suggested" (sugerida) o "pending" (por definir)
    desc   -> que es
    learn  -> que se practica con ella
*/

const DV = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";
const SI = "https://cdn.simpleicons.org/";

const AREAS = [  {
    id: "sistemas",
    title: "Equipos y sistemas",
    color: "#0a84ff",
    items: [
      { name: "Windows 7", slug: "windows7", icon: DV + "windows8/windows8-original.svg", desc: "Sistema operativo de escritorio clásico de Microsoft, común en equipos antiguos y soporte técnico básico.", learn: "Instalación limpia, particionado MBR, controladores y compatibilidad de software antiguo." },
      { name: "Windows 10", slug: "windows10", icon: DV + "windows8/windows8-original.svg", desc: "Sistema operativo estándar en estaciones de trabajo de empresas e instituciones educativas.", learn: "Usuarios locales, políticas de grupo, diagnóstico de fallos y optimización del rendimiento." },
      { name: "Windows 11", slug: "windows11", icon: DV + "windows11/windows11-original.svg", desc: "Versión moderna de Windows con requisitos de seguridad como TPM 2.0 y Secure Boot.", learn: "Instalación en hardware moderno, seguridad del dispositivo y administración del sistema." },
      { name: "Ubuntu", slug: "ubuntu", icon: DV + "ubuntu/ubuntu-plain.svg", desc: "Distribución Linux basada en Debian, fácil de usar y muy popular en desarrollo y nube.", learn: "Terminal Bash, paquetes con APT, permisos de archivos y entorno de desarrollo." },
      { name: "Debian", slug: "debian", icon: DV + "debian/debian-original.svg", desc: "Distribución Linux reconocida por su estabilidad y su compromiso con el software libre.", learn: "Administración por consola, repositorios y bases sólidas para servidores." },
      { name: "Linux Mint", slug: "linuxmint", icon: SI + "linuxmint/87CF3E", desc: "Distribución Linux amigable basada en Ubuntu, ideal para pasar desde Windows.", learn: "Personalización del escritorio, mantenimiento del sistema y herramientas gráficas y de consola." },
      { name: "Fedora", slug: "fedora", icon: DV + "fedora/fedora-plain.svg", desc: "Distribución comunitaria patrocinada por Red Hat, con tecnologías Linux muy recientes.", learn: "Paquetes con DNF, introducción al ecosistema Red Hat y seguridad con SELinux." },
      { name: "VirtualBox", slug: "virtualbox", icon: SI + "virtualbox/183A61", desc: "Programa gratuito para crear y ejecutar máquinas virtuales de prueba.", learn: "Laboratorios aislados, redes NAT e internas, instantáneas (snapshots) y pruebas de sistemas." },
      { name: "VMware Workstation", slug: "vmware", icon: SI + "vmware/607078", desc: "Plataforma profesional de virtualización de escritorio para simular infraestructuras.", learn: "Clonación de máquinas virtuales, redes virtuales avanzadas y simulación de servidores." },
      { name: "Rufus", slug: "rufus", icon: "", desc: "Utilidad ligera para crear USB booteables a partir de imágenes ISO.", learn: "Preparar medios de instalación de Windows y Linux con esquemas GPT/UEFI y MBR/BIOS." },
      { name: "Ventoy", slug: "ventoy", icon: "", desc: "Herramienta que permite arrancar varias ISO desde un solo USB.", learn: "Armar un USB de soporte técnico con varios instaladores y herramientas de rescate." },
      { name: "CPU-Z", slug: "cpuz", icon: "", desc: "Programa de diagnóstico que muestra el detalle del procesador, la placa base y la memoria RAM.", learn: "Identificar la arquitectura del hardware, frecuencias, latencias y componentes." },
      { name: "MemTest86", slug: "memtest86", icon: "", desc: "Herramienta que arranca desde USB para comprobar el estado de la memoria RAM.", learn: "Detectar módulos de RAM defectuosos y pantallazos azules causados por hardware." },
      { name: "Prime95", slug: "prime95", icon: "", desc: "Programa de cálculo intensivo usado para pruebas de estrés del procesador.", learn: "Medir temperaturas máximas, estabilidad de la fuente de poder y disipación." },
      { name: "Clonezilla", slug: "clonezilla", icon: "", desc: "Sistema libre para clonar discos y particiones, útil para respaldos y despliegues masivos.", learn: "Crear imágenes maestras de sistemas y restaurar laboratorios completos con rapidez." }
    ]
  },
];