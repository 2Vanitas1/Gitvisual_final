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
    {
    id: "redes",
    title: "Redes e infraestructura",
    color: "#00b4d8",
    items: [
      { name: "Cisco Packet Tracer", slug: "packettracer", icon: SI + "cisco/1BA0D7", desc: "Simulador visual de redes de Cisco para diseñar y probar topologías.", learn: "Configuración de routers y switches Cisco IOS, VLANs, enrutamiento y subredes." },
      { name: "GNS3", slug: "gns3", icon: SI + "gns3/2B6598", desc: "Emulador de redes que ejecuta imágenes reales de sistemas operativos de red.", learn: "Simulación de topologías empresariales complejas con dispositivos virtuales y reales." },
      { name: "Wireshark", slug: "wireshark", icon: SI + "wireshark/1679A7", desc: "Analizador de protocolos líder para inspeccionar el tráfico de red paquete por paquete.", learn: "Captura de tramas, análisis de TCP/IP, diagnóstico de latencia y detección de anomalías." },
      { name: "Nmap", slug: "nmap", icon: "", desc: "Escáner de red de código abierto para descubrir equipos, puertos abiertos y servicios.", learn: "Auditoría de la superficie de red, detección de sistemas operativos y revisión de firewalls." },
      { name: "PuTTY", slug: "putty", icon: DV + "putty/putty-original.svg", desc: "Cliente ligero de terminal para conexiones remotas por SSH, Telnet y puerto serial.", learn: "Acceso remoto seguro a servidores Linux y configuración inicial de equipos por consola." },
      { name: "MikroTik RouterOS", slug: "mikrotik", icon: SI + "mikrotik/293239", desc: "Sistema de enrutamiento usado en equipos RouterBOARD y por proveedores de internet.", learn: "NAT, firewall, control de ancho de banda (Queues), VPN y balanceo de carga." },
      { name: "Winbox", slug: "winbox", icon: SI + "mikrotik/293239", desc: "Utilidad gráfica oficial para administrar routers MikroTik por IP o por MAC.", learn: "Administración de interfaces y rutas, y monitoreo del tráfico en tiempo real." },
      { name: "Ubiquiti UniFi", slug: "ubiquiti", icon: SI + "ubiquiti/0559C9", desc: "Ecosistema de puntos de acceso Wi-Fi, switches y controladores centralizados.", learn: "Redes inalámbricas corporativas, portales cautivos y gestión centralizada de puntos de acceso." },
      { name: "iPerf3", slug: "iperf3", icon: "", status: "suggested", desc: "Herramienta de línea de comandos para medir el ancho de banda máximo de una red IP.", learn: "Pruebas de rendimiento TCP/UDP para certificar enlaces cableados e inalámbricos." },
      { name: "Zabbix", slug: "zabbix", icon: SI + "zabbix/D40000", status: "suggested", desc: "Plataforma de monitoreo en tiempo real para redes, servidores y servicios.", learn: "Agentes, alertas tempranas, paneles de disponibilidad y protocolo SNMP." },
      { name: "EVE-NG", slug: "eveng", icon: "", status: "suggested", desc: "Emulador de redes de varios fabricantes que se usa desde el navegador.", learn: "Laboratorios avanzados con equipos Cisco, MikroTik, Fortinet y servidores Linux." }
    ]
  },
  {
    id: "servidores",
    title: "Servidores",
    color: "#6366f1",
    items: [
      { name: "Windows Server", slug: "windowsserver", icon: DV + "windows8/windows8-original.svg", desc: "Sistema operativo de Microsoft para administrar recursos, identidades y servicios de red.", learn: "Instalación de roles y características, almacenamiento y administración centralizada." },
      { name: "Active Directory", slug: "activedirectory", icon: "", desc: "Servicio de directorio de Microsoft para autenticar usuarios y equipos en un dominio.", learn: "Creación de dominios, unidades organizativas (OU), usuarios y políticas de grupo (GPO)." },
      { name: "Ubuntu Server", slug: "ubuntuserver", icon: DV + "ubuntu/ubuntu-plain.svg", desc: "Edición de Ubuntu sin entorno gráfico, optimizada para servidores web, nube y contenedores.", learn: "Administración por SSH, red con Netplan, firewall UFW y despliegue de servicios." },
      { name: "Red Hat Enterprise Linux", slug: "rhel", icon: DV + "redhat/redhat-original.svg", desc: "Distribución Linux empresarial, estándar en banca, telecomunicaciones y centros de datos.", learn: "Servicios con systemd, seguridad con SELinux, almacenamiento LVM y administración corporativa." },
      { name: "Apache", slug: "apache", icon: DV + "apache/apache-original.svg", desc: "Servidor web HTTP de código abierto, modular y de larga trayectoria.", learn: "Virtual Hosts, certificados SSL/TLS, módulos de reescritura y permisos web." },
      { name: "Nginx", slug: "nginx", icon: DV + "nginx/nginx-original.svg", desc: "Servidor web de alto rendimiento y proxy inverso.", learn: "Sitios estáticos, configuración como proxy inverso y balanceo de carga." },
      { name: "BIND (DNS)", slug: "bind", icon: "", desc: "Implementación de referencia del protocolo DNS para resolver nombres de dominio.", learn: "Zonas directas e inversas, registros A, CNAME y MX, y resolución interna de dominios." },
      { name: "Servidor DHCP", slug: "dhcp", icon: "", desc: "Servicio que asigna automáticamente dirección IP, máscara, puerta de enlace y DNS.", learn: "Ámbitos (scopes), reservas por dirección MAC y tiempos de concesión." },
      { name: "Samba", slug: "samba", icon: "", desc: "Implementación libre del protocolo SMB/CIFS para compartir archivos e impresoras entre Linux y Windows.", learn: "Carpetas compartidas en red con permisos por usuario y grupo en entornos mixtos." },
      { name: "OpenSSH", slug: "openssh", icon: "", desc: "Conjunto de herramientas para administración remota cifrada y transferencia de archivos (SFTP).", learn: "Autenticación con llaves públicas y privadas, endurecimiento (hardening) y túneles SSH." },
      { name: "Docker", slug: "docker", icon: DV + "docker/docker-original.svg", desc: "Plataforma de contenedores que empaqueta aplicaciones con todas sus dependencias.", learn: "Imágenes con Dockerfile, gestión de contenedores, volúmenes y redes aisladas." }
    ]
  },
    {
    id: "bases-datos",
    title: "Bases de datos",
    color: "#10b981",
    items: [
      { name: "MySQL", slug: "mysql", icon: DV + "mysql/mysql-original.svg", desc: "Sistema de bases de datos relacionales muy popular en aplicaciones web.", learn: "Modelo entidad-relación, consultas SQL, índices, claves foráneas y respaldos." },
      { name: "MariaDB", slug: "mariadb", icon: DV + "mariadb/mariadb-original.svg", desc: "Bifurcación comunitaria de MySQL, compatible y estándar en muchas distribuciones Linux.", learn: "Motores de almacenamiento, privilegios de usuario y consultas relacionales." },
      { name: "PostgreSQL", slug: "postgresql", icon: DV + "postgresql/postgresql-original.svg", desc: "Sistema de bases de datos objeto-relacional avanzado, enfocado en integridad y extensibilidad.", learn: "Tipos de datos avanzados, transacciones ACID, vistas y procedimientos almacenados." },
      { name: "SQL Server", slug: "sqlserver", icon: DV + "microsoftsqlserver/microsoftsqlserver-plain.svg", desc: "Motor de base de datos relacional empresarial de Microsoft con lenguaje T-SQL.", learn: "Esquemas corporativos, triggers, procedimientos almacenados y administración de instancias." },
      { name: "SQLite", slug: "sqlite", icon: DV + "sqlite/sqlite-original.svg", desc: "Motor SQL autocontenido y sin servidor, guardado en un único archivo.", learn: "Persistencia local en aplicaciones de escritorio y móviles, y prototipos rápidos." },
      { name: "MongoDB", slug: "mongodb", icon: DV + "mongodb/mongodb-original.svg", desc: "Base de datos NoSQL orientada a documentos JSON de esquema flexible.", learn: "Operaciones CRUD en colecciones, documentos embebidos y consultas de agregación." },
      { name: "Firebase", slug: "firebase", icon: DV + "firebase/firebase-plain.svg", desc: "Plataforma de Google en la nube con base de datos en tiempo real y autenticación.", learn: "Sincronización de datos en vivo, reglas de seguridad y backend rápido para apps." },
      { name: "phpMyAdmin", slug: "phpmyadmin", icon: SI + "phpmyadmin/6C78AF", desc: "Herramienta web en PHP para administrar servidores MySQL y MariaDB.", learn: "Crear tablas de forma visual, importar y exportar scripts SQL y gestionar registros." },
      { name: "SQL Server Management Studio", slug: "ssms", icon: DV + "microsoftsqlserver/microsoftsqlserver-plain.svg", desc: "Entorno oficial de Microsoft para configurar, administrar y consultar SQL Server.", learn: "Scripts T-SQL, planes de ejecución, diagramas de base de datos y copias de seguridad." },
      { name: "XAMPP", slug: "xampp", icon: SI + "xampp/FB7A24", desc: "Paquete de servidor local que integra Apache, MariaDB, PHP y Perl.", learn: "Montar entornos de desarrollo web local y probar bases de datos." },
      { name: "DB Browser for SQLite", slug: "dbbrowser", icon: DV + "sqlite/sqlite-original.svg", desc: "Herramienta visual de código abierto para crear y editar archivos SQLite.", learn: "Inspeccionar tablas locales, ejecutar consultas SQL y depurar datos." }
    ]
  },
    {
    id: "programacion",
    title: "Programación",
    color: "#8b5cf6",
    items: [
      { name: "Python", slug: "python", icon: DV + "python/python-original.svg", desc: "Lenguaje de sintaxis clara, usado en automatización, web y datos.", learn: "Estructuras de datos, programación orientada a objetos, scripts de administración y archivos." },
      { name: "Java", slug: "java", icon: DV + "java/java-original.svg", desc: "Lenguaje orientado a objetos y fuertemente tipado, muy demandado en aplicaciones empresariales.", learn: "Clases, herencia, interfaces, colecciones y aplicaciones estructuradas." },
      { name: "HTML", slug: "html5", icon: DV + "html5/html5-original.svg", desc: "Lenguaje de marcado estándar para estructurar el contenido de las páginas web.", learn: "Etiquetas semánticas, formularios, tablas, accesibilidad y estructura de proyectos web." },
      { name: "PSeInt", slug: "pseint", icon: "", desc: "Herramienta educativa en español para aprender lógica de programación con pseudocódigo.", learn: "Algoritmos secuenciales, condicionales, bucles, arreglos y diagramas de flujo iniciales." },
      { name: "Visual Studio Code", slug: "vscode", icon: DV + "vscode/vscode-original.svg", desc: "Editor de código ligero y extensible, con Git y depuración integrados.", learn: "Extensiones, terminal integrada, formateo de código y flujo de trabajo moderno." },
      { name: "NetBeans", slug: "netbeans", icon: SI + "apachenetbeanside/1B6AC6", desc: "Entorno de desarrollo (IDE) enfocado en proyectos Java de escritorio y web.", learn: "Interfaces gráficas con Swing, proyectos Maven/Ant y depuración paso a paso." },
      { name: "IntelliJ IDEA", slug: "intellij", icon: DV + "intellij/intellij-original.svg", desc: "IDE profesional de JetBrains con análisis inteligente de código y refactorización.", learn: "Desarrollo ágil en Java, autocompletado, control de versiones integrado y buenas prácticas." },
      { name: "CSS", slug: "css3", icon: DV + "css3/css3-original.svg", status: "suggested", desc: "Lenguaje de hojas de estilo que define el diseño visual, los colores y la disposición de una web.", learn: "Flexbox, CSS Grid, diseño responsivo (media queries) y estilizado de interfaces." },
      { name: "JavaScript", slug: "javascript", icon: DV + "javascript/javascript-original.svg", status: "suggested", desc: "Lenguaje de la web que aporta interactividad dinámica en el navegador.", learn: "Manipulación del DOM, eventos, consumo de APIs (Fetch) y lógica del lado del cliente." }
    ]
    },
      {
      id: "seguridad",
      title: "Seguridad",
      color: "#ef4444",
      items: [
        { name: "Kali Linux", slug: "kalilinux", icon: SI + "kalilinux/557C94", desc: "Distribución Linux basada en Debian, especializada en auditoría de seguridad y pruebas de penetración.", learn: "Reconocimiento de activos, evaluación controlada de vulnerabilidades y análisis forense." },
        { name: "Metasploit", slug: "metasploit", icon: SI + "metasploit/2596CD", desc: "Framework de ciberseguridad para desarrollar y probar exploits en entornos autorizados.", learn: "Ciclo de explotación, verificación de parches y simulación de amenazas en laboratorio." },
        { name: "BitLocker", slug: "bitlocker", icon: DV + "windows11/windows11-original.svg", desc: "Cifrado de volumen completo integrado en las ediciones profesionales de Windows.", learn: "Proteger datos en reposo ante robo de equipos y gestionar claves de recuperación." },
        { name: "Malwarebytes", slug: "malwarebytes", icon: "", desc: "Herramienta antimalware para detectar y eliminar amenazas persistentes y adware.", learn: "Análisis profundo de equipos comprometidos, cuarentena y limpieza de software malicioso." },
        { name: "Bitwarden", slug: "bitwarden", icon: SI + "bitwarden/175DDC", desc: "Gestor de contraseñas de código abierto con cifrado de extremo a extremo.", learn: "Generar claves robustas, gestionar credenciales y usar autenticación en dos pasos (2FA)." },
        { name: "ClamAV", slug: "clamav", icon: "", desc: "Motor antivirus de código abierto para detectar troyanos, virus y malware en servidores Linux.", learn: "Escaneo por consola, actualización de firmas y protección de servidores de archivos y correo." },
        { name: "????????", slug: "sandbox1", icon: "", status: "pending", desc: "Espacio reservado para una herramienta de entorno aislado (sandbox). Ejemplos posibles: Windows Sandbox, Sandboxie-Plus o ANY.RUN.", learn: "Ejecutar archivos sospechosos de forma segura, sin afectar el sistema principal." },
        { name: "????????", slug: "sandbox2", icon: "", status: "pending", desc: "Espacio reservado para otra herramienta de aislamiento y pruebas controladas.", learn: "Observar el comportamiento de procesos, cambios en el registro y tráfico de red en un entorno contenido." }
      ]
    },
      {
    id: "diseno",
    title: "Diseño y modelado",
    color: "#ec4899",
    items: [
      { name: "Figma", slug: "figma", icon: DV + "figma/figma-original.svg", desc: "Herramienta colaborativa de diseño de interfaces (UX/UI) y prototipado en la nube.", learn: "Wireframes, sistemas de diseño con componentes y prototipos navegables antes de programar." },
      { name: "Canva", slug: "canva", icon: DV + "canva/canva-original.svg", desc: "Plataforma de diseño gráfico para presentaciones, infografías y material visual.", learn: "Comunicación visual de proyectos técnicos y presentaciones académicas." },
      { name: "PlantUML", slug: "plantuml", icon: "", desc: "Herramienta que genera diagramas UML y de arquitectura a partir de texto plano.", learn: "Diagramas de casos de uso, clases y secuencia, versionables en Git." },
      { name: "????????", slug: "diagramas1", icon: "", status: "pending", desc: "Espacio reservado para una herramienta de diagramas de flujo, secuencia y actores. Ejemplos posibles: draw.io, StarUML, Visual Paradigm o Lucidchart.", learn: "Elaborar diagramas de flujo, procesos y topologías visuales." },
      { name: "????????", slug: "diagramas2", icon: "", status: "pending", desc: "Espacio reservado para otra herramienta de modelado técnico o entidad-relación.", learn: "Documentar gráficamente sistemas, modelos de datos y arquitectura de software." }
    ]
  },
    {
    id: "herramientas",
    title: "Herramientas de trabajo",
    color: "#f59e0b",
    items: [
      { name: "Git", slug: "git", icon: DV + "git/git-original.svg", desc: "Sistema de control de versiones distribuido, estándar en el desarrollo de software.", learn: "Commits, ramas, fusiones (merge), resolución de conflictos e historial de cambios." },
      { name: "GitHub", slug: "github", icon: SI + "github/181717", desc: "Plataforma de repositorios Git, colaboración y portafolio profesional.", learn: "Pull requests, issues, trabajo colaborativo y publicación con GitHub Pages." },
      { name: "GitKraken", slug: "gitkraken", icon: SI + "gitkraken/179287", desc: "Cliente gráfico para visualizar el árbol de commits y gestionar repositorios Git.", learn: "Entender ramas de forma visual, usar stash y trabajar en equipo." },
      { name: "GitLab", slug: "gitlab", icon: DV + "gitlab/gitlab-original.svg", desc: "Plataforma DevOps con repositorios Git, seguimiento de tareas e integración continua.", learn: "Repositorios privados, control de acceso por roles e introducción a pipelines CI/CD." },
      { name: "Excel", slug: "excel", icon: "", desc: "Hoja de cálculo estándar para análisis de datos, inventarios, presupuestos y reportes.", learn: "Fórmulas lógicas y de búsqueda, tablas dinámicas, gráficos e inventarios de TI." },
      { name: "Word", slug: "word", icon: "", desc: "Procesador de textos para documentación técnica, informes y manuales.", learn: "Estilos, tablas de contenido automáticas, normas de presentación e informes técnicos." },
      { name: "PowerPoint", slug: "powerpoint", icon: "", desc: "Herramienta de presentaciones para exponer proyectos, propuestas y sustentaciones.", learn: "Síntesis visual de información técnica, estructura de diapositivas y defensa de proyectos." }
    ]
  },
];

/* Colores de los cuadritos con iniciales (cuando no hay logo) */
const COLORES_RESPALDO = {
  windows7: "#0078d4", windows10: "#0078d4", windowsserver: "#0078d4",
  rufus: "#2563eb", ventoy: "#0284c7", cpuz: "#7c3aed", memtest86: "#dc2626",
  prime95: "#059669", clonezilla: "#d97706", nmap: "#0d9488", iperf3: "#4f46e5",
  eveng: "#1d4ed8", bind: "#0369a1", dhcp: "#0891b2", samba: "#b91c1c",
  openssh: "#334155", activedirectory: "#0078d4", pseint: "#0284c7",
  malwarebytes: "#1d4ed8", clamav: "#dc2626", sandbox1: "#db2777",
  sandbox2: "#db2777", plantuml: "#16a34a", diagramas1: "#e11d48",
  diagramas2: "#e11d48", excel: "#15803d", word: "#1d4ed8", powerpoint: "#c2410c"
};