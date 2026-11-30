/**
 * Moteur Multi-Équipements Cisco Packet Tracer Web + Aide-Mémoire Interactif des Commandes IOS
 * Couvre 100% des commandes clés CCNA 1, CCNA 2, CCNA 3 et CCNP ENCOR (AAA, Hardening, GRE, IPsec IKEv1 Phase 1/2, VRF, OSPF, EIGRP, BGP, NAT, ACL, STP, LACP, HSRP, DHCP Snooping/DAI).
 */

(function () {
  'use strict';

  const STORAGE_KEY_TP = 'netexam_prep_tp_multi_v2';

  // ===========================================================================
  // 1. AIDE-MÉMOIRE INTERACTIF DES COMMANDES CISCO IOS (Classé par module)
  // ===========================================================================

  const CLI_CHEATSHEET = [
    {
      id: 'ccna1',
      badge: 'CCNA 1',
      title: 'Bases, Console, SSH, AAA Local & SVI',
      tpIndex: 0,
      cards: [
        {
          title: 'Identité, DNS & Mots de passe',
          goal: 'Nommer l’équipement, désactiver la recherche DNS sur faute de frappe et chiffrer les mots de passe.',
          code: `hostname R1
no ip domain-lookup
enable secret Cisco123!
service password-encryption
banner motd #Acces Autorise Uniquement#`
        },
        {
          title: 'Sécurisation Ligne Console',
          goal: 'Protéger l’accès physique console et éviter que les logs ne coupent la ligne en cours de saisie.',
          code: `line console 0
 password Console123
 login
 logging synchronous`
        },
        {
          title: 'Accès distant SSH (Clé RSA 2048 & VTY)',
          goal: 'Activer SSHv2 avec un compte local et bloquer Telnet sur les lignes virtuelles.',
          code: `ip domain-name cisco.com
username admin secret Admin123!
crypto key generate rsa general-keys modulus 2048
ip ssh version 2
line vty 0 15
 transport input ssh
 login local
 exec-timeout 6`
        },
        {
          title: 'Authentification AAA Locale (Console & SSH)',
          goal: 'Remplacer le login basique par le moteur AAA Cisco sur la console et les lignes VTY.',
          code: `username Admin1 secret admin1pa55
aaa new-model
aaa authentication login default local
aaa authentication login SSH-LOGIN local
line console 0
 login authentication default
line vty 0 4
 transport input ssh
 login authentication SSH-LOGIN`
        },
        {
          title: 'Interface Routeur, SVI Switch & Sauvegarde',
          goal: 'Attribuer une IP, allumer le port, définir la passerelle d’un switch L2 et sauvegarder.',
          code: `interface g0/0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown
! Sur un Switch L2 uniquement :
interface vlan 1
 ip address 192.168.1.2 255.255.255.0
 no shutdown
ip default-gateway 192.168.1.1
! Sauvegarde & Vérification :
copy running-config startup-config
show ip interface brief`
        }
      ]
    },
    {
      id: 'ccna2',
      badge: 'CCNA 2',
      title: 'VLANs, Trunk, STP, EtherChannel, Sécurité L2, DHCP & HSRP',
      tpIndex: 1,
      cards: [
        {
          title: 'Création VLANs & Lien Trunk 802.1Q',
          goal: 'Affecter une plage de ports à un VLAN et monter un Trunk avec Native VLAN dédié.',
          code: `vlan 10
 name ADMIN
interface range g1/0/1-10
 switchport mode access
 switchport access vlan 10
interface g1/0/24
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,99`
        },
        {
          title: 'Routage Inter-VLAN (Router-on-a-Stick vs Switch L3)',
          goal: 'Faire communiquer plusieurs VLANs via sous-interfaces 802.1Q ou via SVI avec ip routing.',
          code: `! Option A : Router-on-a-Stick (Routeur)
interface g0/0/1.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0

! Option B : Switch Multicouche (L3)
ip routing
interface vlan 10
 ip address 192.168.10.1 255.255.255.0
 no shutdown`
        },
        {
          title: 'Port-Security, DHCP Snooping & ARP Inspection (DAI)',
          goal: 'Verrouiller les adresses MAC par port et bloquer les faux serveurs DHCP et l’ARP spoofing.',
          code: `interface g1/0/1
 switchport mode access
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation restrict

ip dhcp snooping
ip dhcp snooping vlan 10,20
ip arp inspection vlan 10,20
interface g1/0/24
 ip dhcp snooping trust
 ip arp inspection trust`
        },
        {
          title: 'Spanning Tree (Rapid-PVST+) & EtherChannel LACP',
          goal: 'Forcer le Root Bridge, activer PortFast/BPDU Guard côté PC et agréger 2 liens en LACP.',
          code: `spanning-tree mode rapid-pvst
spanning-tree vlan 10 root primary
interface g1/0/1
 spanning-tree portfast
 spanning-tree bpduguard enable

interface range g1/0/21-22
 channel-group 1 mode active
interface port-channel 1
 switchport mode trunk`
        },
        {
          title: 'Serveur DHCPv4, Relais DHCP, Routes & HSRP v2',
          goal: 'Distribuer des IP automatiquement et assurer la redondance de passerelle avec HSRP.',
          code: `ip dhcp excluded-address 192.168.1.1 192.168.1.10
ip dhcp pool LAN
 network 192.168.1.0 255.255.255.0
 default-router 192.168.1.1
 dns-server 8.8.8.8

interface g0/0/1
 ip helper-address 10.0.0.254
 standby version 2
 standby 1 ip 192.168.1.254
 standby 1 priority 150
 standby 1 preempt`
        }
      ]
    },
    {
      id: 'ccna3',
      badge: 'CCNA 3',
      title: 'OSPFv2, Listes de Contrôle d’Accès (ACL) & NAT / PAT',
      tpIndex: 3,
      cards: [
        {
          title: 'OSPFv2 (Processus, Coûts & Timers)',
          goal: 'Activer OSPF, fixer le Router-ID, propager la route par défaut et ajuster coût/timers.',
          code: `router ospf 1
 router-id 1.1.1.1
 network 192.168.1.0 0.0.0.255 area 0
 passive-interface g0/0/1
 default-information originate

interface s0/1/0
 ip ospf cost 50
 ip ospf hello-interval 5
 ip ospf dead-interval 20`
        },
        {
          title: 'ACL Standard (VTY) & ACL Étendue Nommée',
          goal: 'Restreindre l’accès SSH par ACL standard et filtrer finement les flux WAN par ACL étendue.',
          code: `! ACL Standard (sur VTY ou près de la destination)
access-list 10 permit host 192.168.3.3
line vty 0 4
 access-class 10 in

! ACL Étendue Nommée (placée près de la source)
ip access-list extended FILTRE_WAN
 permit tcp host 192.168.1.10 host 64.101.255.254 eq 443
 deny icmp any any
 permit ip any any
interface g0/0/0
 ip access-group FILTRE_WAN in`
        },
        {
          title: 'NAT Statique & PAT (Overload)',
          goal: 'Traduire tout un réseau privé sur l’IP publique WAN (PAT) ou publier un serveur interne.',
          code: `interface g0/0/1
 ip nat inside
interface s0/1/0
 ip nat outside

! PAT (Overload)
access-list 1 permit 192.168.1.0 0.0.0.255
ip nat inside source list 1 interface s0/1/0 overload

! NAT Statique (1 pour 1)
ip nat inside source static 192.168.1.3 209.165.200.230`
        }
      ]
    },
    {
      id: 'ccnp-tunnels',
      badge: 'CCNP • Tunnels & VPN',
      title: 'Tunnel GRE Point-à-Point & VPN IPsec Site-à-Site (IKE Phase 1 & 2)',
      tpIndex: 4,
      cards: [
        {
          title: 'Tunnel GRE Point-à-Point (RA ↔ RB)',
          goal: 'Encapsuler des réseaux privés ou protocoles de routage à travers un réseau public.',
          code: `interface tunnel 0
 ip address 10.10.10.1 255.255.255.252
 tunnel source s0/1/0
 tunnel destination 209.165.122.2
 tunnel mode gre ip
 no shutdown
! Route vers le LAN distant à travers le tunnel :
ip route 192.168.2.0 255.255.255.0 10.10.10.2`
        },
        {
          title: 'VPN IPsec — Étape 1 : Licence & Trafic Intéressant (ACL 110)',
          goal: 'Activer le pack sécurité et définir avec une ACL quel flux déclenche le chiffrement IPsec.',
          code: `license boot level network-essentials
access-list 110 permit ip 192.168.1.0 0.0.0.255 192.168.3.0 0.0.0.255`
        },
        {
          title: 'VPN IPsec — Étape 2 : IKE Phase 1 (ISAKMP Policy & Clé pré-partagée)',
          goal: 'Négocier le canal de contrôle sécurisé (AES 256, Pre-Share, Diffie-Hellman Groupe 5).',
          code: `crypto isakmp policy 10
 encryption aes 256
 authentication pre-share
 group 5
 exit
crypto isakmp key vpnpa55 address 10.2.2.2`
        },
        {
          title: 'VPN IPsec — Étape 3 : IKE Phase 2 (Transform-Set, Crypto Map & Interface)',
          goal: 'Définir le chiffrement des données (ESP-AES + ESP-SHA) et attacher la Crypto Map à la sortie WAN.',
          code: `crypto ipsec transform-set VPN-SET esp-aes esp-sha-hmac
crypto map VPN-MAP 10 ipsec-isakmp
 description VPN connection to R3
 set peer 10.2.2.2
 set transform-set VPN-SET
 match address 110
 exit
interface s0/1/0
 crypto map VPN-MAP`
        }
      ]
    },
    {
      id: 'ccnp-encor',
      badge: 'CCNP ENCOR',
      title: 'Hardening, NTP/Syslog, SNMPv3, EIGRP, BGP & VRF',
      tpIndex: 6,
      cards: [
        {
          title: 'Hardening & Protection Anti-Bruteforce',
          goal: 'Imposer une longueur minimale de mot de passe et bloquer les attaques par force brute SSH.',
          code: `security password min-length 10
login block-for 180 attempts 4 within 120
login delay 2
ip ssh version 2
ip ssh time-out 60
ip ssh authentication-retries 3`
        },
        {
          title: 'NTP, Syslog & Supervision SNMPv3 (authPriv)',
          goal: 'Horodater précisément les logs et chiffrer la supervision SNMPv3 en SHA + AES 128.',
          code: `ntp server 10.1.1.100
service timestamps log datetime msec
logging host 10.1.1.200
logging trap informational

snmp-server group ADMIN v3 priv
snmp-server user USER1 ADMIN v3 auth sha AuthPass123 priv aes 128 PrivPass123`
        },
        {
          title: 'Routage EIGRP, eBGP & Isolation VRF-Lite',
          goal: 'Configurer EIGRP, monter un voisinage BGP inter-AS et isoler une interface dans une VRF.',
          code: `! EIGRP
router eigrp 100
 eigrp router-id 1.1.1.1
 network 192.168.1.0 0.0.0.255
 no auto-summary

! BGP
router bgp 65001
 bgp router-id 1.1.1.1
 neighbor 10.1.1.2 remote-as 65002
 network 192.168.1.0 mask 255.255.255.0

! VRF-Lite
ip vrf CLIENT_A
 rd 65001:1
interface g0/0/1
 ip vrf forwarding CLIENT_A
 ip address 192.168.1.1 255.255.255.0`
        }
      ]
    }
  ];

  // ===========================================================================
  // 2. CATALOGUE DES 7 TP MULTI-ÉQUIPEMENTS (Entraînement sur toutes les commandes)
  // ===========================================================================

  const TP_CATALOG = [
    // -------------------------------------------------------------------------
    // TP 01 : CCNA 1 & CCNP AAA / SSH / HARDENING (R1 <-> SW1)
    // -------------------------------------------------------------------------
    {
      id: 'tp1-aaa-ssh-hardening',
      number: 'TP 01',
      level: 'CCNA 1 & CCNP • Accès, SSH & AAA',
      title: 'Sécurisation Initiale, Console, Clé RSA SSH & AAA Local',
      context: 'Configurez l’identité et le durcissement de R1 (hostname, no ip domain-lookup, enable secret, anti-bruteforce), puis activez l’authentification AAA locale sur la console et en SSH (RSA 2048 bits) sur les lignes VTY.',
      devices: [
        {
          id: 'R1',
          label: 'R1 (Routeur Edge)',
          kind: 'router',
          model: 'Cisco ISR 4331',
          initialHostname: 'Router',
          initialInterfaces: {
            'GigabitEthernet0/0/0': { ip: 'unassigned', mask: '', status: 'administratively down', mode: 'routed' }
          }
        },
        {
          id: 'SW1',
          label: 'SW1 (Switch LAN)',
          kind: 'switch',
          model: 'Catalyst 2960',
          initialHostname: 'Switch',
          initialInterfaces: {
            'GigabitEthernet0/1': { ip: 'unassigned', mask: '', status: 'up', mode: 'access', accessVlan: 1 },
            'Vlan1': { ip: 'unassigned', mask: '', status: 'administratively down', mode: 'svi' }
          }
        }
      ],
      links: [
        { from: 'R1', fromIf: 'GigabitEthernet0/0/0', to: 'SW1', toIf: 'GigabitEthernet0/1', label: 'G0/0/0 ↔ Gi0/1 (192.168.1.0/24)' }
      ],
      topologyTable: [
        { dev: 'R1', iface: 'Global & AAA', ip: 'hostname R1 • Admin1', note: 'aaa new-model + default local + SSH-LOGIN' },
        { dev: 'R1', iface: 'SSH & VTY 0 4', ip: 'ccnp.com • RSA 2048', note: 'transport input ssh + login authentication SSH-LOGIN' },
        { dev: 'R1', iface: 'G0/0/0', ip: '192.168.1.1 /24', note: 'no shutdown' },
        { dev: 'SW1', iface: 'Vlan1 & GW', ip: '192.168.1.2 /24', note: 'ip default-gateway 192.168.1.1' }
      ],
      tasks: [
        {
          id: 't1',
          device: 'R1',
          title: 'Identité, DNS, Enable Secret & Chiffrement sur R1',
          detail: 'Configurez hostname R1, no ip domain-lookup, enable secret (valeur au choix) et service password-encryption.',
          hint: 'enable → conf t → hostname R1 → no ip domain-lookup → enable secret Cisco123 → service password-encryption',
          check: net => net.R1.hostname === 'R1' && net.R1.noDomainLookup && Boolean(net.R1.enableSecret) && net.R1.passwordEncryption
        },
        {
          id: 't2',
          device: 'R1',
          title: 'Créer Admin1 et activer AAA sur la Console (login authentication default)',
          detail: 'Créez username Admin1 secret admin1pa55, activez aaa new-model, aaa authentication login default local et appliquez-le sur line console 0 (avec logging synchronous).',
          hint: 'username Admin1 secret admin1pa55 → aaa new-model → aaa authentication login default local → line console 0 → login authentication default → logging synchronous → exit',
          check: net => net.R1.users['Admin1'] && net.R1.aaaNewModel && net.R1.aaaLists['default'] === 'local' && net.R1.lineCon.loginAuth === 'default'
        },
        {
          id: 't3',
          device: 'R1',
          title: 'Configurer SSH (ccnp.com, RSA 2048) et la liste AAA "SSH-LOGIN" sur VTY 0 4',
          detail: 'Définissez ip domain-name ccnp.com, générez la clé RSA 2048 bits, créez aaa authentication login SSH-LOGIN local et appliquez-la sur line vty 0 4 avec transport input ssh.',
          hint: 'ip domain-name ccnp.com → crypto key generate rsa (puis 2048) → aaa authentication login SSH-LOGIN local → line vty 0 4 → transport input ssh → login authentication SSH-LOGIN → exit',
          check: net => net.R1.domainName === 'ccnp.com' && net.R1.rsaModulus >= 2048 && net.R1.aaaLists['SSH-LOGIN'] === 'local' && net.R1.lineVty.transportInput === 'ssh' && net.R1.lineVty.loginAuth === 'SSH-LOGIN'
        },
        {
          id: 't4',
          device: 'R1',
          title: 'Allumer G0/0/0 (192.168.1.1/24) sur R1 et configurer Vlan1 + Passerelle sur SW1',
          detail: 'Sur R1 : G0/0/0 en 192.168.1.1 255.255.255.0 (no shut). Sur SW1 : interface vlan 1 en 192.168.1.2 255.255.255.0 (no shut) et ip default-gateway 192.168.1.1.',
          hint: 'Sur R1 : int g0/0/0 → ip add 192.168.1.1 255.255.255.0 → no shut | Sur SW1 : en → conf t → int vlan 1 → ip add 192.168.1.2 255.255.255.0 → no shut → exit → ip default-gateway 192.168.1.1',
          check: net => {
            const g0 = net.R1.interfaces['GigabitEthernet0/0/0'];
            const v1 = net.SW1.interfaces['Vlan1'];
            return g0?.ip === '192.168.1.1' && g0?.status === 'up' && v1?.ip === '192.168.1.2' && v1?.status === 'up' && net.SW1.defaultGateway === '192.168.1.1';
          }
        }
      ]
    },

    // -------------------------------------------------------------------------
    // TP 02 : CCNA 2 — VLANs, TRUNK, ROUTER-ON-A-STICK & SERVEUR DHCP (R1 <-> SW1)
    // -------------------------------------------------------------------------
    {
      id: 'tp2-roas-dhcp-vlan',
      number: 'TP 02',
      level: 'CCNA 2 • VLANs, RoaS & DHCPv4',
      title: 'VLANs, Trunk 802.1Q, Router-on-a-Stick & Serveur DHCP',
      context: 'Créez le VLAN 10 (ADMIN) sur SW1, affectez les ports G1/0/1-10, montez le Trunk G1/0/24 (Native 99, Allowed 10,20,99), puis configurez la sous-interface G0/0/1.10 et le serveur DHCPv4 sur R1.',
      devices: [
        {
          id: 'SW1',
          label: 'SW1 (Switch Accès)',
          kind: 'switch',
          model: 'Catalyst 9300',
          initialHostname: 'SW1',
          initialInterfaces: {
            'GigabitEthernet1/0/1': { ip: 'unassigned', mask: '', status: 'up', mode: 'dynamic auto', accessVlan: 1 },
            'GigabitEthernet1/0/24': { ip: 'unassigned', mask: '', status: 'up', mode: 'dynamic auto', accessVlan: 1, trunkNative: 1 }
          }
        },
        {
          id: 'R1',
          label: 'R1 (Routeur DHCP & RoaS)',
          kind: 'router',
          model: 'Cisco ISR 4331',
          initialHostname: 'R1',
          initialInterfaces: {
            'GigabitEthernet0/0/1': { ip: 'unassigned', mask: '', status: 'up', mode: 'routed' }
          }
        }
      ],
      links: [
        { from: 'SW1', fromIf: 'GigabitEthernet1/0/24', to: 'R1', toIf: 'GigabitEthernet0/0/1', label: 'G1/0/24 ↔ G0/0/1 (Trunk 802.1Q)' }
      ],
      topologyTable: [
        { dev: 'SW1', iface: 'VLAN 10 & G1/0/1-10', ip: 'name ADMIN', note: 'switchport mode access + access vlan 10' },
        { dev: 'SW1', iface: 'G1/0/24 (Trunk)', ip: 'Native VLAN 99', note: 'allowed vlan 10,20,99' },
        { dev: 'R1', iface: 'G0/0/1.10 (Sub-if)', ip: '192.168.10.1 /24', note: 'encapsulation dot1Q 10' },
        { dev: 'R1', iface: 'Pool DHCP "LAN"', ip: '192.168.10.0 /24', note: 'Exclude .1-.10 • GW .1 • DNS 8.8.8.8' }
      ],
      tasks: [
        {
          id: 't1',
          device: 'SW1',
          title: 'Créer le VLAN 10 (ADMIN) et affecter G1/0/1-10 en Access VLAN 10',
          detail: 'Sur SW1, créez vlan 10 (name ADMIN) puis utilisez interface range g1/0/1-10 pour les passer en access vlan 10.',
          hint: 'en → conf t → vlan 10 → name ADMIN → int range g1/0/1-10 → switchport mode access → switchport access vlan 10',
          check: net => net.SW1.vlans[10]?.toUpperCase() === 'ADMIN' && net.SW1.interfaces['GigabitEthernet1/0/1']?.mode === 'access' && net.SW1.interfaces['GigabitEthernet1/0/1']?.accessVlan === 10
        },
        {
          id: 't2',
          device: 'SW1',
          title: 'Configurer le Trunk sur G1/0/24 (Native 99, Allowed 10,20,99)',
          detail: 'Sur SW1, passez interface g1/0/24 en mode trunk, native vlan 99 et allowed vlan 10,20,99.',
          hint: 'int g1/0/24 → switchport mode trunk → switchport trunk native vlan 99 → switchport trunk allowed vlan 10,20,99',
          check: net => {
            const p = net.SW1.interfaces['GigabitEthernet1/0/24'];
            return p?.mode === 'trunk' && p?.trunkNative === 99 && p?.allowedVlans === '10,20,99';
          }
        },
        {
          id: 't3',
          device: 'R1',
          title: 'Configurer Router-on-a-Stick sur R1 (interface g0/0/1.10)',
          detail: 'Cliquez sur R1. Créez la sous-interface g0/0/1.10 avec encapsulation dot1Q 10 et l’IP 192.168.10.1 255.255.255.0.',
          hint: 'Sur R1 : en → conf t → int g0/0/1.10 → encapsulation dot1Q 10 → ip address 192.168.10.1 255.255.255.0',
          check: net => {
            const sub = net.R1.interfaces['GigabitEthernet0/0/1.10'];
            return sub?.dot1q === 10 && sub?.ip === '192.168.10.1' && sub?.mask === '255.255.255.0';
          }
        },
        {
          id: 't4',
          device: 'R1',
          title: 'Configurer le Serveur DHCPv4 (Exclusion + Pool LAN) sur R1',
          detail: 'Excluez 192.168.10.1 à 192.168.10.10, puis créez ip dhcp pool LAN avec network 192.168.10.0 255.255.255.0, default-router 192.168.10.1 et dns-server 8.8.8.8.',
          hint: 'exit → ip dhcp excluded-address 192.168.10.1 192.168.10.10 → ip dhcp pool LAN → network 192.168.10.0 255.255.255.0 → default-router 192.168.10.1 → dns-server 8.8.8.8',
          check: net => {
            const pool = net.R1.dhcpPools['LAN'];
            return net.R1.dhcpExcluded.length > 0 && pool?.network === '192.168.10.0 255.255.255.0' && pool?.defaultRouter === '192.168.10.1' && pool?.dnsServer === '8.8.8.8';
          }
        }
      ]
    },

    // -------------------------------------------------------------------------
    // TP 03 : CCNA 2 / CCNP — STP, PORT-SECURITY, SNOOPING/DAI, LACP & HSRP
    // -------------------------------------------------------------------------
    {
      id: 'tp3-stp-sec-lacp-hsrp',
      number: 'TP 03',
      level: 'CCNA 2 & CCNP • Switching & Sécurité L2',
      title: 'Rapid-PVST+, Port-Security, DHCP Snooping/DAI, LACP & HSRP',
      context: 'Sur SW1, configurez Rapid-PVST+ (Root VLAN 10, PortFast + BPDU Guard), Port-Security (Max 2, Sticky, Restrict), DHCP Snooping + DAI (VLAN 10,20 + Trust G1/0/24), EtherChannel LACP (G1/0/21-22) et HSRP v2.',
      devices: [
        {
          id: 'SW1',
          label: 'SW1 (Distribution 1)',
          kind: 'switch',
          model: 'Catalyst 9300 L3',
          initialHostname: 'SW1',
          initialInterfaces: {
            'GigabitEthernet1/0/1': { ip: 'unassigned', mask: '', status: 'up', mode: 'access', accessVlan: 10 },
            'GigabitEthernet1/0/21': { ip: 'unassigned', mask: '', status: 'up', mode: 'trunk' },
            'GigabitEthernet1/0/22': { ip: 'unassigned', mask: '', status: 'up', mode: 'trunk' },
            'GigabitEthernet1/0/24': { ip: 'unassigned', mask: '', status: 'up', mode: 'trunk' },
            'GigabitEthernet0/0/1': { ip: '192.168.1.2', mask: '255.255.255.0', status: 'up', mode: 'routed' }
          }
        },
        {
          id: 'SW2',
          label: 'SW2 (Distribution 2)',
          kind: 'switch',
          model: 'Catalyst 9300 L3',
          initialHostname: 'SW2',
          initialInterfaces: {
            'GigabitEthernet1/0/21': { ip: 'unassigned', mask: '', status: 'up', mode: 'trunk', channelGroup: 1, channelMode: 'active' },
            'GigabitEthernet1/0/22': { ip: 'unassigned', mask: '', status: 'up', mode: 'trunk', channelGroup: 1, channelMode: 'active' }
          }
        }
      ],
      links: [
        { from: 'SW1', fromIf: 'GigabitEthernet1/0/21', to: 'SW2', toIf: 'GigabitEthernet1/0/21', label: 'G1/0/21-22 ══ Port-channel 1 (LACP)' }
      ],
      topologyTable: [
        { dev: 'SW1', iface: 'STP & G1/0/1', ip: 'rapid-pvst • root vlan 10', note: 'G1/0/1 : portfast + bpduguard enable' },
        { dev: 'SW1', iface: 'G1/0/1 (Port-Sec)', ip: 'max 2 • sticky • restrict', note: 'switchport port-security' },
        { dev: 'SW1', iface: 'Snooping & DAI', ip: 'VLAN 10,20', note: 'G1/0/24 : dhcp snooping trust + arp inspection trust' },
        { dev: 'SW1', iface: 'G1/0/21-22 & G0/0/1', ip: 'Po1 LACP • HSRP v2', note: 'standby 1 ip 192.168.1.254 • prio 150 • preempt' }
      ],
      tasks: [
        {
          id: 't1',
          device: 'SW1',
          title: 'Activer Rapid-PVST+ (Root Primary VLAN 10) et PortFast + BPDU Guard sur G1/0/1',
          detail: 'Passez en spanning-tree mode rapid-pvst, spanning-tree vlan 10 root primary, puis sur G1/0/1 activez portfast et bpduguard enable.',
          hint: 'en → conf t → spanning-tree mode rapid-pvst → spanning-tree vlan 10 root primary → int g1/0/1 → spanning-tree portfast → spanning-tree bpduguard enable',
          check: net => {
            const p = net.SW1.interfaces['GigabitEthernet1/0/1'];
            return net.SW1.stpMode === 'rapid-pvst' && net.SW1.stpRootVlans.includes(10) && p?.portfast && p?.bpduguard;
          }
        },
        {
          id: 't2',
          device: 'SW1',
          title: 'Configurer Port-Security sur G1/0/1 (Maximum 2, Sticky, Restrict)',
          detail: 'Sous interface g1/0/1, activez switchport mode access, port-security, maximum 2, mac-address sticky et violation restrict.',
          hint: 'int g1/0/1 → switchport mode access → switchport port-security → switchport port-security maximum 2 → switchport port-security mac-address sticky → switchport port-security violation restrict',
          check: net => {
            const p = net.SW1.interfaces['GigabitEthernet1/0/1'];
            return p?.portSec && p?.portSecMax === 2 && p?.portSecSticky && p?.portSecViolation === 'restrict';
          }
        },
        {
          id: 't3',
          device: 'SW1',
          title: 'Activer DHCP Snooping & DAI (VLAN 10,20) et Trust sur G1/0/24',
          detail: 'Activez ip dhcp snooping, ip dhcp snooping vlan 10,20, ip arp inspection vlan 10,20, puis trust sur G1/0/24.',
          hint: 'exit → ip dhcp snooping → ip dhcp snooping vlan 10,20 → ip arp inspection vlan 10,20 → int g1/0/24 → ip dhcp snooping trust → ip arp inspection trust',
          check: net => {
            const p = net.SW1.interfaces['GigabitEthernet1/0/24'];
            return net.SW1.security.dhcpSnooping && net.SW1.security.dhcpSnoopingVlans.includes(10) && net.SW1.security.daiVlans.includes(10) && p?.dhcpTrust && p?.daiTrust;
          }
        },
        {
          id: 't4',
          device: 'SW1',
          title: 'Monter l’EtherChannel LACP (G1/0/21-22) et HSRP v2 sur G0/0/1',
          detail: 'Groupez G1/0/21-22 en channel-group 1 mode active (et Po1 en trunk). Puis sur G0/0/1 : standby version 2, standby 1 ip 192.168.1.254, priority 150, preempt.',
          hint: 'int range g1/0/21-22 → channel-group 1 mode active → int po1 → switchport mode trunk → int g0/0/1 → standby version 2 → standby 1 ip 192.168.1.254 → standby 1 priority 150 → standby 1 preempt',
          check: net => {
            const g21 = net.SW1.interfaces['GigabitEthernet1/0/21'];
            const po1 = net.SW1.interfaces['Port-channel1'];
            const g01 = net.SW1.interfaces['GigabitEthernet0/0/1'];
            return g21?.channelGroup === 1 && po1?.mode === 'trunk' && g01?.hsrpVer === 2 && g01?.hsrpIp === '192.168.1.254' && g01?.hsrpPrio === 150 && g01?.hsrpPreempt;
          }
        }
      ]
    },

    // -------------------------------------------------------------------------
    // TP 04 : CCNA 3 — OSPFv2 (TIMERS/COST), ACL ÉTENDUE & NAT / PAT
    // -------------------------------------------------------------------------
    {
      id: 'tp4-ospf-acl-nat',
      number: 'TP 04',
      level: 'CCNA 3 • OSPF, ACL & NAT/PAT',
      title: 'OSPFv2 (Coûts/Timers), ACL Étendue Nommée & NAT/PAT',
      context: 'Configurez OSPFv2 sur R1 (avec propagation de route par défaut et ajustement des timers/coût sur S0/1/0), filtrez le trafic avec l’ACL étendue FILTRE_WAN, et activez le PAT (overload) ainsi que le NAT statique.',
      devices: [
        {
          id: 'R1',
          label: 'R1 (Routeur Bordure NAT)',
          kind: 'router',
          model: 'Cisco ISR 4331',
          initialHostname: 'R1',
          initialInterfaces: {
            'GigabitEthernet0/0/0': { ip: '192.168.1.1', mask: '255.255.255.0', status: 'up', mode: 'routed' },
            'GigabitEthernet0/0/1': { ip: '192.168.1.254', mask: '255.255.255.0', status: 'up', mode: 'routed' },
            'Serial0/1/0': { ip: '209.165.200.225', mask: '255.255.255.252', status: 'up', mode: 'routed' }
          }
        },
        {
          id: 'R2',
          label: 'ISP / R2 (WAN)',
          kind: 'router',
          model: 'Cisco ASR 1001',
          initialHostname: 'R2-WAN',
          initialInterfaces: {
            'Serial0/1/0': { ip: '209.165.200.226', mask: '255.255.255.252', status: 'up', mode: 'routed' }
          }
        }
      ],
      links: [
        { from: 'R1', fromIf: 'Serial0/1/0', to: 'R2', toIf: 'Serial0/1/0', label: 'S0/1/0 ↔ S0/1/0 (WAN 209.165.200.224/30)' }
      ],
      topologyTable: [
        { dev: 'R1', iface: 'OSPF 1 & S0/1/0', ip: 'RID 1.1.1.1 • Area 0', note: 'S0/1/0 : cost 50, hello 5, dead 20' },
        { dev: 'R1', iface: 'ACL FILTRE_WAN', ip: 'Appliquée sur G0/0/0 in', note: 'permit tcp ... eq 443, deny icmp, permit ip' },
        { dev: 'R1', iface: 'NAT / PAT', ip: 'G0/0/1 inside • S0/1/0 outside', note: 'ACL 1 overload + static 192.168.1.3 -> 209.165.200.230' }
      ],
      tasks: [
        {
          id: 't1',
          device: 'R1',
          title: 'Configurer OSPF 1 (RID 1.1.1.1, Area 0, Passive G0/0/1, Default-Info)',
          detail: 'Sous router ospf 1 : router-id 1.1.1.1, network 192.168.1.0 0.0.0.255 area 0, passive-interface g0/0/1 et default-information originate.',
          hint: 'en → conf t → router ospf 1 → router-id 1.1.1.1 → network 192.168.1.0 0.0.0.255 area 0 → passive-interface g0/0/1 → default-information originate',
          check: net => {
            const o = net.R1.ospf;
            return o.processId === 1 && o.routerId === '1.1.1.1' && o.networks.includes('192.168.1.0 0.0.0.255 area 0') &&
                   o.passiveInterfaces.includes('GigabitEthernet0/0/1') && o.defaultOriginate;
          }
        },
        {
          id: 't2',
          device: 'R1',
          title: 'Ajuster le coût OSPF (50) et les timers (Hello 5 / Dead 20) sur S0/1/0',
          detail: 'Sous interface s0/1/0, configurez ip ospf cost 50, ip ospf hello-interval 5 et ip ospf dead-interval 20.',
          hint: 'int s0/1/0 → ip ospf cost 50 → ip ospf hello-interval 5 → ip ospf dead-interval 20',
          check: net => {
            const s0 = net.R1.interfaces['Serial0/1/0'];
            return s0?.ospfCost === 50 && s0?.ospfHello === 5 && s0?.ospfDead === 20;
          }
        },
        {
          id: 't3',
          device: 'R1',
          title: 'Créer l’ACL étendue FILTRE_WAN et l’appliquer sur G0/0/0 in',
          detail: 'Créez ip access-list extended FILTRE_WAN (permit tcp host 192.168.1.10 host 64.101.255.254 eq 443, deny icmp any any, permit ip any any) et appliquez-la sur g0/0/0 in.',
          hint: 'exit → ip access-list extended FILTRE_WAN → permit tcp host 192.168.1.10 host 64.101.255.254 eq 443 → deny icmp any any → permit ip any any → int g0/0/0 → ip access-group FILTRE_WAN in',
          check: net => {
            const rules = net.R1.extAcls['FILTRE_WAN'] || [];
            const g0 = net.R1.interfaces['GigabitEthernet0/0/0'];
            return rules.length >= 3 && g0?.aclIn === 'FILTRE_WAN';
          }
        },
        {
          id: 't4',
          device: 'R1',
          title: 'Configurer le PAT (Overload sur S0/1/0) et le NAT Statique (.3 -> .230)',
          detail: 'Définissez g0/0/1 en ip nat inside, s0/1/0 en ip nat outside, access-list 1 permit 192.168.1.0 0.0.0.255, le PAT overload sur s0/1/0 et le NAT statique de 192.168.1.3 vers 209.165.200.230.',
          hint: 'int g0/0/1 → ip nat inside → int s0/1/0 → ip nat outside → exit → access-list 1 permit 192.168.1.0 0.0.0.255 → ip nat inside source list 1 interface s0/1/0 overload → ip nat inside source static 192.168.1.3 209.165.200.230',
          check: net => {
            const g1 = net.R1.interfaces['GigabitEthernet0/0/1'];
            const s0 = net.R1.interfaces['Serial0/1/0'];
            return g1?.natSide === 'inside' && s0?.natSide === 'outside' && net.R1.natOverload && net.R1.natStatic['192.168.1.3'] === '209.165.200.230';
          }
        }
      ]
    },

    // -------------------------------------------------------------------------
    // TP 05 : CCNP — TUNNEL GRE POINT-À-POINT (RA <-> RB)
    // -------------------------------------------------------------------------
    {
      id: 'tp5-gre-tunnel',
      number: 'TP 05',
      level: 'CCNP ENCOR • Tunnel GRE (RA ↔ RB)',
      title: 'Configuration d’un Tunnel GRE Point-à-Point (RA & RB)',
      context: 'Montez le tunnel GRE Tunnel 0 entre RA et RB au-dessus de leurs interfaces WAN Serial0/1/0, puis ajoutez les routes statiques pour joindre les réseaux LAN privés 192.168.1.0/24 et 192.168.2.0/24 via 10.10.10.0/30.',
      devices: [
        {
          id: 'RA',
          label: 'RA (Site A)',
          kind: 'router',
          model: 'Cisco ISR 4331',
          initialHostname: 'RA',
          initialInterfaces: {
            'Serial0/1/0': { ip: '64.103.211.2', mask: '255.255.255.252', status: 'up', mode: 'routed' },
            'GigabitEthernet0/0': { ip: '192.168.1.1', mask: '255.255.255.0', status: 'up', mode: 'routed' }
          }
        },
        {
          id: 'RB',
          label: 'RB (Site B)',
          kind: 'router',
          model: 'Cisco ISR 4331',
          initialHostname: 'RB',
          initialInterfaces: {
            'Serial0/1/0': { ip: '209.165.122.2', mask: '255.255.255.252', status: 'up', mode: 'routed' },
            'GigabitEthernet0/0': { ip: '192.168.2.1', mask: '255.255.255.0', status: 'up', mode: 'routed' }
          }
        }
      ],
      links: [
        { from: 'RA', fromIf: 'Serial0/1/0', to: 'RB', toIf: 'Serial0/1/0', label: 'Tunnel 0 GRE (10.10.10.0/30) sur WAN S0/1/0' }
      ],
      topologyTable: [
        { dev: 'RA', iface: 'Tunnel 0', ip: '10.10.10.1 /30', note: 'source s0/1/0 • dest 209.165.122.2 • mode gre ip' },
        { dev: 'RA', iface: 'Route Statique', ip: '192.168.2.0 /24', note: 'Next-hop : 10.10.10.2' },
        { dev: 'RB', iface: 'Tunnel 0', ip: '10.10.10.2 /30', note: 'source s0/1/0 • dest 64.103.211.2 • mode gre ip' },
        { dev: 'RB', iface: 'Route Statique', ip: '192.168.1.0 /24', note: 'Next-hop : 10.10.10.1' }
      ],
      tasks: [
        {
          id: 't1',
          device: 'RA',
          title: 'Sur RA : configurer l’interface Tunnel 0 (GRE over IP)',
          detail: 'Configurez interface tunnel 0 avec l’IP 10.10.10.1 255.255.255.252, tunnel source s0/1/0, tunnel destination 209.165.122.2, tunnel mode gre ip et no shutdown.',
          hint: 'Sur RA : en → conf t → interface tunnel 0 → ip address 10.10.10.1 255.255.255.252 → tunnel source s0/1/0 → tunnel destination 209.165.122.2 → tunnel mode gre ip → no shutdown',
          check: net => {
            const t = net.RA.interfaces['Tunnel0'];
            return t?.ip === '10.10.10.1' && t?.mask === '255.255.255.252' && t?.tunnelSource === 'Serial0/1/0' && t?.tunnelDest === '209.165.122.2' && t?.tunnelMode === 'gre ip' && t?.status === 'up';
          }
        },
        {
          id: 't2',
          device: 'RA',
          title: 'Sur RA : router le trafic privé 192.168.2.0/24 via 10.10.10.2',
          detail: 'En configuration globale sur RA, ajoutez la route statique vers le LAN de RB à travers le tunnel.',
          hint: 'Sur RA : exit → ip route 192.168.2.0 255.255.255.0 10.10.10.2',
          check: net => net.RA.staticRoutes.includes('192.168.2.0 255.255.255.0 10.10.10.2')
        },
        {
          id: 't3',
          device: 'RB',
          title: 'Sur RB : configurer l’interface Tunnel 0 et la route retour vers 192.168.1.0/24',
          detail: 'Cliquez sur RB. Configurez Tunnel 0 (IP 10.10.10.2/30, source s0/1/0, destination 64.103.211.2, tunnel mode gre ip, no shutdown) puis ip route 192.168.1.0 255.255.255.0 10.10.10.1.',
          hint: 'Sur RB : en → conf t → int tunnel 0 → ip add 10.10.10.2 255.255.255.252 → tunnel source s0/1/0 → tunnel destination 64.103.211.2 → tunnel mode gre ip → no shut → exit → ip route 192.168.1.0 255.255.255.0 10.10.10.1',
          check: net => {
            const t = net.RB.interfaces['Tunnel0'];
            return t?.ip === '10.10.10.2' && t?.tunnelSource === 'Serial0/1/0' && t?.tunnelDest === '64.103.211.2' && net.RB.staticRoutes.includes('192.168.1.0 255.255.255.0 10.10.10.1');
          }
        }
      ]
    },

    // -------------------------------------------------------------------------
    // TP 06 : CCNP — VPN IPSEC SITE-À-SITE (R1 <-> R3)
    // -------------------------------------------------------------------------
    {
      id: 'tp6-ipsec-vpn',
      number: 'TP 06',
      level: 'CCNP ENCOR • VPN IPsec (R1 ↔ R3)',
      title: 'VPN IPsec Site-à-Site : IKE Phase 1 (ISAKMP) & Phase 2 (Crypto Map)',
      context: 'Configurez un tunnel VPN IPsec Site-à-Site entre R1 (LAN 192.168.1.0/24, WAN 10.1.1.2) et R3 (LAN 192.168.3.0/24, WAN 10.2.2.2) : ACL 110, ISAKMP Policy 10 (AES 256, Pre-Share, Group 5), Clé vpnpa55, Transform-Set VPN-SET et Crypto Map VPN-MAP sur S0/1/0.',
      devices: [
        {
          id: 'R1',
          label: 'R1 (Site Siège)',
          kind: 'router',
          model: 'Cisco ISR 4331 (Sec)',
          initialHostname: 'R1',
          initialInterfaces: {
            'Serial0/1/0': { ip: '10.1.1.2', mask: '255.255.255.252', status: 'up', mode: 'routed' },
            'GigabitEthernet0/0': { ip: '192.168.1.1', mask: '255.255.255.0', status: 'up', mode: 'routed' }
          }
        },
        {
          id: 'R3',
          label: 'R3 (Site Distant)',
          kind: 'router',
          model: 'Cisco ISR 4331 (Sec)',
          initialHostname: 'R3',
          initialInterfaces: {
            'Serial0/1/0': { ip: '10.2.2.2', mask: '255.255.255.252', status: 'up', mode: 'routed' },
            'GigabitEthernet0/0': { ip: '192.168.3.1', mask: '255.255.255.0', status: 'up', mode: 'routed' }
          }
        }
      ],
      links: [
        { from: 'R1', fromIf: 'Serial0/1/0', to: 'R3', toIf: 'Serial0/1/0', label: 'WAN S0/1/0 (10.1.1.2 ↔ 10.2.2.2 • Tunnel IPsec ESP)' }
      ],
      topologyTable: [
        { dev: 'R1', iface: 'ACL 110 & Peer', ip: '192.168.1.0 -> 192.168.3.0', note: 'Peer : 10.2.2.2 • Key : vpnpa55' },
        { dev: 'R1 & R3', iface: 'ISAKMP Policy 10', ip: 'aes 256 • pre-share • group 5', note: 'Transform-set : VPN-SET (esp-aes esp-sha-hmac)' },
        { dev: 'R1 & R3', iface: 'Crypto Map VPN-MAP', ip: 'Seq 10 ipsec-isakmp', note: 'match address 110 • Appliquée sur interface s0/1/0' },
        { dev: 'R3', iface: 'ACL 110 & Peer', ip: '192.168.3.0 -> 192.168.1.0', note: 'Peer : 10.1.1.2 • Key : vpnpa55' }
      ],
      tasks: [
        {
          id: 't1',
          device: 'R1',
          title: 'Sur R1 : identifier le trafic intéressant (ACL 110) et configurer IKE Phase 1',
          detail: 'Créez access-list 110 permit ip 192.168.1.0 0.0.0.255 192.168.3.0 0.0.0.255, puis crypto isakmp policy 10 (encryption aes 256, authentication pre-share, group 5) et la clé vpnpa55 pour 10.2.2.2.',
          hint: 'Sur R1 : en → conf t → access-list 110 permit ip 192.168.1.0 0.0.0.255 192.168.3.0 0.0.0.255 → crypto isakmp policy 10 → encryption aes 256 → authentication pre-share → group 5 → exit → crypto isakmp key vpnpa55 address 10.2.2.2',
          check: net => {
            const c = net.R1.crypto;
            return net.R1.stdAcls[110]?.includes('192.168.1.0 0.0.0.255 192.168.3.0 0.0.0.255') &&
                   c.isakmpEnc === 'aes 256' && c.isakmpAuth === 'pre-share' && c.isakmpGroup === 5 &&
                   c.keys['10.2.2.2'] === 'vpnpa55';
          }
        },
        {
          id: 't2',
          device: 'R1',
          title: 'Sur R1 : configurer IKE Phase 2 (VPN-SET, VPN-MAP 10) et l’appliquer sur S0/1/0',
          detail: 'Créez le transform-set VPN-SET (esp-aes esp-sha-hmac), la crypto map VPN-MAP 10 ipsec-isakmp (set peer 10.2.2.2, set transform-set VPN-SET, match address 110) et attachez-la sous interface s0/1/0.',
          hint: 'Sur R1 : crypto ipsec transform-set VPN-SET esp-aes esp-sha-hmac → crypto map VPN-MAP 10 ipsec-isakmp → description VPN connection to R3 → set peer 10.2.2.2 → set transform-set VPN-SET → match address 110 → exit → interface s0/1/0 → crypto map VPN-MAP',
          check: net => {
            const c = net.R1.crypto;
            return c.transformSets['VPN-SET'] === 'esp-aes esp-sha-hmac' &&
                   c.mapName === 'VPN-MAP' && c.mapPeer === '10.2.2.2' && c.mapTransform === 'VPN-SET' && c.mapAcl === '110' &&
                   net.R1.interfaces['Serial0/1/0']?.cryptoMap === 'VPN-MAP';
          }
        },
        {
          id: 't3',
          device: 'R3',
          title: 'Sur R3 : configurer l’ACL 110 réciproque et IKE Phase 1 vers 10.1.1.2',
          detail: 'Cliquez sur R3. Créez access-list 110 permit ip 192.168.3.0 0.0.0.255 192.168.1.0 0.0.0.255, crypto isakmp policy 10 (aes 256, pre-share, group 5) et crypto isakmp key vpnpa55 address 10.1.1.2.',
          hint: 'Sur R3 : en → conf t → access-list 110 permit ip 192.168.3.0 0.0.0.255 192.168.1.0 0.0.0.255 → crypto isakmp policy 10 → encryption aes 256 → authentication pre-share → group 5 → exit → crypto isakmp key vpnpa55 address 10.1.1.2',
          check: net => {
            const c = net.R3.crypto;
            return net.R3.stdAcls[110]?.includes('192.168.3.0 0.0.0.255 192.168.1.0 0.0.0.255') &&
                   c.isakmpEnc === 'aes 256' && c.isakmpGroup === 5 && c.keys['10.1.1.2'] === 'vpnpa55';
          }
        },
        {
          id: 't4',
          device: 'R3',
          title: 'Sur R3 : configurer IKE Phase 2 (VPN-SET, VPN-MAP 10) et l’appliquer sur S0/1/0',
          detail: 'Créez VPN-SET, la crypto map VPN-MAP 10 ipsec-isakmp (set peer 10.1.1.2, set transform-set VPN-SET, match address 110) et attachez-la sous interface s0/1/0.',
          hint: 'Sur R3 : crypto ipsec transform-set VPN-SET esp-aes esp-sha-hmac → crypto map VPN-MAP 10 ipsec-isakmp → set peer 10.1.1.2 → set transform-set VPN-SET → match address 110 → exit → int s0/1/0 → crypto map VPN-MAP',
          check: net => {
            const c = net.R3.crypto;
            return c.transformSets['VPN-SET'] === 'esp-aes esp-sha-hmac' &&
                   c.mapPeer === '10.1.1.2' && c.mapTransform === 'VPN-SET' && c.mapAcl === '110' &&
                   net.R3.interfaces['Serial0/1/0']?.cryptoMap === 'VPN-MAP';
          }
        }
      ]
    },

    // -------------------------------------------------------------------------
    // TP 07 : CCNP ENCOR — VRF-LITE, EIGRP, BGP, NTP, SYSLOG & SNMPv3
    // -------------------------------------------------------------------------
    {
      id: 'tp7-ccnp-vrf-bgp-services',
      number: 'TP 07',
      level: 'CCNP ENCOR • VRF, BGP, EIGRP & Services',
      title: 'VRF-Lite, EIGRP, eBGP, NTP, Syslog & SNMPv3 (authPriv)',
      context: 'Configurez les fonctionnalités avancées CCNP ENCOR sur R1 : isolation VRF CLIENT_A (RD 65001:1), routage EIGRP 100 et BGP 65001, ainsi que la journalisation NTP / Syslog et la supervision chiffrée SNMPv3.',
      devices: [
        {
          id: 'R1',
          label: 'R1 (Core CCNP)',
          kind: 'router',
          model: 'Cisco ASR 1002-HX',
          initialHostname: 'R1-CORE',
          initialInterfaces: {
            'GigabitEthernet0/0/1': { ip: 'unassigned', mask: '', status: 'up', mode: 'routed' },
            'GigabitEthernet0/0/0': { ip: '10.1.1.1', mask: '255.255.255.252', status: 'up', mode: 'routed' }
          }
        },
        {
          id: 'R2',
          label: 'R2 (Peer AS 65002)',
          kind: 'router',
          model: 'Cisco ASR 1001-X',
          initialHostname: 'R2-PEER',
          initialInterfaces: {
            'GigabitEthernet0/0/0': { ip: '10.1.1.2', mask: '255.255.255.252', status: 'up', mode: 'routed' }
          }
        }
      ],
      links: [
        { from: 'R1', fromIf: 'GigabitEthernet0/0/0', to: 'R2', toIf: 'GigabitEthernet0/0/0', label: '10.1.1.0/30 (eBGP AS 65001 ↔ AS 65002)' }
      ],
      topologyTable: [
        { dev: 'R1', iface: 'VRF CLIENT_A & G0/0/1', ip: 'RD 65001:1 • 192.168.1.1/24', note: 'ip vrf forwarding CLIENT_A' },
        { dev: 'R1', iface: 'EIGRP 100', ip: 'RID 1.1.1.1 • 192.168.1.0/24', note: 'no auto-summary' },
        { dev: 'R1', iface: 'BGP 65001', ip: 'RID 1.1.1.1 • Peer 10.1.1.2', note: 'remote-as 65002 + network 192.168.1.0/24' },
        { dev: 'R1', iface: 'NTP, Syslog & SNMPv3', ip: 'NTP 10.1.1.100 • Syslog .200', note: 'SNMPv3 group ADMIN v3 priv + user USER1' }
      ],
      tasks: [
        {
          id: 't1',
          device: 'R1',
          title: 'Créer la VRF CLIENT_A (rd 65001:1) et l’associer à G0/0/1 (192.168.1.1/24)',
          detail: 'Créez ip vrf CLIENT_A avec rd 65001:1, puis sous interface g0/0/1 appliquez ip vrf forwarding CLIENT_A et ip address 192.168.1.1 255.255.255.0.',
          hint: 'en → conf t → ip vrf CLIENT_A → rd 65001:1 → int g0/0/1 → ip vrf forwarding CLIENT_A → ip address 192.168.1.1 255.255.255.0',
          check: net => {
            const g1 = net.R1.interfaces['GigabitEthernet0/0/1'];
            return net.R1.vrfs['CLIENT_A'] === '65001:1' && g1?.vrf === 'CLIENT_A' && g1?.ip === '192.168.1.1';
          }
        },
        {
          id: 't2',
          device: 'R1',
          title: 'Configurer EIGRP 100 (RID 1.1.1.1, réseau 192.168.1.0/24, no auto-summary)',
          detail: 'Sous router eigrp 100, définissez eigrp router-id 1.1.1.1, network 192.168.1.0 0.0.0.255 et no auto-summary.',
          hint: 'router eigrp 100 → eigrp router-id 1.1.1.1 → network 192.168.1.0 0.0.0.255 → no auto-summary',
          check: net => {
            const e = net.R1.eigrp;
            return e.asn === 100 && e.routerId === '1.1.1.1' && e.networks.includes('192.168.1.0 0.0.0.255') && e.noAutoSummary;
          }
        },
        {
          id: 't3',
          device: 'R1',
          title: 'Configurer BGP 65001 (RID 1.1.1.1, voisin 10.1.1.2 AS 65002, réseau 192.168.1.0/24)',
          detail: 'Sous router bgp 65001, configurez bgp router-id 1.1.1.1, neighbor 10.1.1.2 remote-as 65002 et network 192.168.1.0 mask 255.255.255.0.',
          hint: 'router bgp 65001 → bgp router-id 1.1.1.1 → neighbor 10.1.1.2 remote-as 65002 → network 192.168.1.0 mask 255.255.255.0',
          check: net => {
            const b = net.R1.bgp;
            return b.asn === 65001 && b.routerId === '1.1.1.1' && b.neighbors['10.1.1.2']?.remoteAs === 65002 && b.networks.includes('192.168.1.0 mask 255.255.255.0');
          }
        },
        {
          id: 't4',
          device: 'R1',
          title: 'Configurer NTP (10.1.1.100), Syslog (10.1.1.200) et SNMPv3 (ADMIN / USER1)',
          detail: 'En config globale : ntp server 10.1.1.100, service timestamps log datetime msec, logging host 10.1.1.200, logging trap informational, snmp-server group ADMIN v3 priv et snmp-server user USER1 ADMIN v3 auth sha ... priv aes 128 ...',
          hint: 'exit → ntp server 10.1.1.100 → service timestamps log datetime msec → logging host 10.1.1.200 → logging trap informational → snmp-server group ADMIN v3 priv → snmp-server user USER1 ADMIN v3 auth sha cisco1 priv aes 128 cisco2',
          check: net => {
            const s = net.R1.services;
            return s.ntpServer === '10.1.1.100' && s.syslogHost === '10.1.1.200' && s.syslogTrap === 'informational' && s.snmpGroup === 'ADMIN' && s.snmpUser === 'USER1';
          }
        }
      ]
    }
  ];

  // ===========================================================================
  // 3. MOTEUR D'ÉTAT ET D'EXÉCUTION CISCO IOS
  // ===========================================================================

  function loadTpProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_TP);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveTpCompleted(tpId) {
    try {
      const p = loadTpProgress();
      p[tpId] = true;
      localStorage.setItem(STORAGE_KEY_TP, JSON.stringify(p));
    } catch {
      // Ignore
    }
  }

  function normalizeInterfaceName(raw) {
    const s = raw.trim().replace(/\s+/g, '');
    let m = s.match(/^g(?:i(?:g(?:a(?:b(?:i(?:t(?:e(?:t(?:h(?:e(?:r(?:n(?:e(?:t)?)?)?)?)?)?)?)?)?)?)?)?)?)?(\d+\/\d+(?:\/\d+)?(?:\.\d+)?)$/i);
    if (m) return `GigabitEthernet${m[1]}`;
    m = s.match(/^f(?:a(?:s(?:t(?:e(?:t(?:h(?:e(?:r(?:n(?:e(?:t)?)?)?)?)?)?)?)?)?)?)?(\d+(?:\/\d+)?)$/i);
    if (m) return `FastEthernet${m[1]}`;
    m = s.match(/^s(?:e(?:r(?:i(?:a(?:l)?)?)?)?)?(\d+\/\d+\/\d+|\d+\/\d+)$/i);
    if (m) return `Serial${m[1]}`;
    m = s.match(/^l(?:o(?:o(?:p(?:b(?:a(?:c(?:k)?)?)?)?)?)?)?(\d+)$/i);
    if (m) return `Loopback${m[1]}`;
    m = s.match(/^p(?:o(?:r(?:t(?:-?c(?:h(?:a(?:n(?:n(?:e(?:l)?)?)?)?)?)?)?)?)?)?(\d+)$/i);
    if (m) return `Port-channel${m[1]}`;
    m = s.match(/^t(?:u(?:n(?:n(?:e(?:l)?)?)?)?)?(\d+)$/i);
    if (m) return `Tunnel${m[1]}`;
    m = s.match(/^v(?:l(?:a(?:n)?)?)?(\d+)$/i);
    if (m) return `Vlan${m[1]}`;
    return raw.trim();
  }

  function createSingleDeviceState(devMeta) {
    const interfaces = {};
    Object.entries(devMeta.initialInterfaces || {}).forEach(([k, v]) => {
      interfaces[k] = {
        ip: 'unassigned',
        mask: '',
        status: 'up',
        desc: '',
        mode: 'access',
        accessVlan: 1,
        trunkNative: 1,
        allowedVlans: 'all',
        nonegotiate: false,
        portfast: false,
        bpduguard: false,
        channelGroup: null,
        channelMode: null,
        hsrpVer: 1,
        hsrpGroup: null,
        hsrpIp: null,
        hsrpPrio: 100,
        hsrpPreempt: false,
        dhcpTrust: false,
        daiTrust: false,
        portSec: false,
        portSecMax: 1,
        portSecSticky: false,
        portSecViolation: 'shutdown',
        dot1q: null,
        helperAddress: null,
        ospfCost: null,
        ospfHello: 10,
        ospfDead: 40,
        aclIn: null,
        natSide: null,
        tunnelSource: null,
        tunnelDest: null,
        tunnelMode: 'gre ip',
        cryptoMap: null,
        vrf: null,
        ...v
      };
    });

    const initialOutput =
      devMeta.kind === 'pc'
        ? [
            `Cisco Packet Tracer PC Console — ${devMeta.label}`,
            `IPv4 : ${devMeta.pcConfig?.ip} / ${devMeta.pcConfig?.mask} (GW: ${devMeta.pcConfig?.gateway})`,
            `Commandes : ipconfig, ping <ip>, arp -a`
          ].join('\n')
        : [
            `Cisco IOS XE Software, Version 17.09.04a — ${devMeta.model}`,
            `Equipment: ${devMeta.label}`,
            `Press RETURN to get started! (Mode User EXEC ">", tapez "enable" puis "conf t")`
          ].join('\n');

    return {
      id: devMeta.id,
      kind: devMeta.kind,
      model: devMeta.model,
      hostname: devMeta.initialHostname || devMeta.id,
      pcConfig: devMeta.pcConfig ? { ...devMeta.pcConfig } : null,
      lastPingSuccess: null,
      awaitingRsaModulus: false,
      cliMode: devMeta.kind === 'pc' ? 'pc' : 'user',
      selectedInterfaces: [],
      activeVlanId: null,
      activeRouterProto: null,
      activeDhcpPool: null,
      activeExtAcl: null,
      activeVrf: null,
      enableSecret: null,
      passwordEncryption: false,
      noDomainLookup: false,
      bannerMotd: null,
      domainName: null,
      rsaModulus: 0,
      sshVersion: 2,
      users: {},
      aaaNewModel: false,
      aaaLists: {},
      lineCon: { password: null, login: false, loginAuth: null, loggingSync: false },
      lineVty: { transportInput: 'all', loginLocal: false, loginAuth: null, execTimeout: 10, accessClass: null },
      hardening: { minLength: 0, blockFor: null },
      defaultGateway: null,
      ipRouting: false,
      stpMode: 'pvst',
      stpRootVlans: [],
      vlans: { 1: 'default', 99: 'Native_Mgmt' },
      interfaces,
      dhcpExcluded: [],
      dhcpPools: {},
      ospf: { processId: null, routerId: null, networks: [], passiveInterfaces: [], defaultOriginate: false },
      eigrp: { asn: null, routerId: null, networks: [], noAutoSummary: false },
      bgp: { asn: null, routerId: null, neighbors: {}, networks: [] },
      vrfs: {},
      stdAcls: {},
      extAcls: {},
      natOverload: false,
      natStatic: {},
      crypto: {
        isakmpPolicy: null,
        isakmpEnc: null,
        isakmpAuth: null,
        isakmpGroup: null,
        keys: {},
        transformSets: {},
        mapName: null,
        mapPeer: null,
        mapTransform: null,
        mapAcl: null
      },
      services: { ntpServer: null, timestamps: false, syslogHost: null, syslogTrap: null, snmpGroup: null, snmpUser: null },
      staticRoutes: [],
      security: { dhcpSnooping: false, dhcpSnoopingVlans: [], daiVlans: [] },
      saved: false,
      consoleLog: initialOutput,
      history: [],
      histIdx: -1
    };
  }

  function createNetworkState(tp) {
    const net = {};
    tp.devices.forEach(d => {
      net[d.id] = createSingleDeviceState(d);
    });
    return net;
  }

  function getLinkVisualState(tp, net, link) {
    const devA = net[link.from];
    const devB = net[link.to];
    if (!devA || !devB) return { status: 'down', badge: 'DOWN' };

    const ifA = devA.interfaces[link.fromIf];
    const ifB = devB.interfaces[link.toIf];
    if (!ifA || !ifB) return { status: 'down', badge: 'DOWN' };

    if (ifA.status !== 'up' || ifB.status !== 'up') {
      return { status: 'down', badge: 'SHUTDOWN' };
    }

    if (devA.interfaces['Tunnel0']?.status === 'up' && devB.interfaces['Tunnel0']?.status === 'up') {
      return { status: 'up', badge: 'TUNNEL GRE UP' };
    }

    if (ifA.cryptoMap && ifB.cryptoMap) {
      return { status: 'up', badge: 'IPSEC VPN UP' };
    }

    if (ifA.mode === 'trunk' || ifB.mode === 'trunk') {
      if (ifA.channelGroup && ifB.channelGroup) {
        return { status: 'up', badge: 'Po1 LACP UP' };
      }
      return { status: 'up', badge: `802.1Q (Nat ${ifA.trunkNative || 1})` };
    }

    return { status: 'up', badge: 'LINK UP' };
  }

  function getPromptString(state) {
    if (state.awaitingRsaModulus) return 'How many bits in the modulus [512]:';
    if (state.kind === 'pc') return `C:\\Users\\${state.hostname}>`;
    const h = state.hostname;
    switch (state.cliMode) {
      case 'user':
        return `${h}>`;
      case 'exec':
        return `${h}#`;
      case 'config':
        return `${h}(config)#`;
      case 'config-if':
        return state.selectedInterfaces.length > 1 ? `${h}(config-if-range)#` : `${h}(config-if)#`;
      case 'config-subif':
        return `${h}(config-subif)#`;
      case 'config-vlan':
        return `${h}(config-vlan)#`;
      case 'config-router':
        return `${h}(config-router)#`;
      case 'config-line':
        return `${h}(config-line)#`;
      case 'config-dhcp':
        return `${h}(dhcp-config)#`;
      case 'config-ext-nacl':
        return `${h}(config-ext-nacl)#`;
      case 'config-isakmp':
        return `${h}(config-isakmp)#`;
      case 'config-crypto-map':
        return `${h}(config-crypto-map)#`;
      case 'config-vrf':
        return `${h}(config-vrf)#`;
      default:
        return `${h}#`;
    }
  }

  function ensureInterface(state, name) {
    if (!state.interfaces[name]) {
      const isUp = name.startsWith('Loopback') || name.startsWith('Port-channel') || name.startsWith('Tunnel') || name.includes('.');
      state.interfaces[name] = {
        ip: 'unassigned',
        mask: '',
        status: isUp ? 'up' : 'administratively down',
        desc: '',
        mode: name.startsWith('Vlan') ? 'svi' : 'access',
        accessVlan: 1,
        trunkNative: 1,
        allowedVlans: 'all',
        nonegotiate: false,
        portfast: false,
        bpduguard: false,
        channelGroup: null,
        channelMode: null,
        hsrpVer: 1,
        hsrpGroup: null,
        hsrpIp: null,
        hsrpPrio: 100,
        hsrpPreempt: false,
        dhcpTrust: false,
        daiTrust: false,
        portSec: false,
        portSecMax: 1,
        portSecSticky: false,
        portSecViolation: 'shutdown',
        dot1q: null,
        helperAddress: null,
        ospfCost: null,
        ospfHello: 10,
        ospfDead: 40,
        aclIn: null,
        natSide: null,
        tunnelSource: null,
        tunnelDest: null,
        tunnelMode: 'gre ip',
        cryptoMap: null,
        vrf: null
      };
    }
    return state.interfaces[name];
  }

  function executeShowCommand(net, state, cmdLower) {
    if (cmdLower === 'show version' || cmdLower === 'sh ver') {
      return `Cisco IOS XE Software, Version 17.09.04a (${state.model})\nTechnology Package : network-essentials & securityk9 (Active)`;
    }
    if (cmdLower === 'show ip interface brief' || cmdLower === 'sh ip int br' || cmdLower === 'show ip int br') {
      const header = 'Interface                  IP-Address      OK? Method Status                Protocol';
      const rows = Object.entries(state.interfaces).map(([name, info]) => {
        const proto = info.status === 'up' ? 'up' : 'down';
        return `${name.padEnd(26)} ${(info.ip || 'unassigned').padEnd(15)} YES manual ${info.status.padEnd(21)} ${proto}`;
      });
      return [header, ...rows].join('\n');
    }
    if (cmdLower === 'show vlan brief' || cmdLower === 'sh vlan br' || cmdLower === 'show vlan') {
      const header = 'VLAN Name                             Status    Ports\n---- -------------------------------- --------- -------------------------------';
      const rows = Object.entries(state.vlans).map(([vid, vname]) => `${String(vid).padEnd(4)} ${String(vname).padEnd(32)} active`);
      return [header, ...rows].join('\n');
    }
    if (cmdLower.startsWith('show ip route') || cmdLower.startsWith('sh ip route')) {
      const lines = ['Codes: C - connected, S - static, O - OSPF, D - EIGRP, B - BGP', ''];
      Object.entries(state.interfaces).forEach(([name, inf]) => {
        if (inf.ip && inf.ip !== 'unassigned' && inf.status === 'up') {
          lines.push(`C     ${inf.ip} is directly connected, ${name}${inf.vrf ? ` (VRF ${inf.vrf})` : ''}`);
        }
      });
      state.staticRoutes.forEach(r => lines.push(`S     ${r}`));
      return lines.join('\n');
    }
    if (cmdLower.startsWith('show ip nat') || cmdLower.startsWith('sh ip nat')) {
      return [
        'Pro Inside global      Inside local       Outside local      Outside global',
        ...Object.entries(state.natStatic).map(([loc, glob]) => `--- ${glob.padEnd(18)} ${loc.padEnd(18)} ---                ---`),
        `PAT Overload active: ${state.natOverload ? 'Yes' : 'No'}`
      ].join('\n');
    }
    if (cmdLower.startsWith('show crypto') || cmdLower.startsWith('sh crypto')) {
      return [
        `ISAKMP Policy 10 : Enc=${state.crypto.isakmpEnc || 'none'}, Auth=${state.crypto.isakmpAuth || 'none'}, DH Group=${state.crypto.isakmpGroup || 'none'}`,
        `Transform-Sets   : ${JSON.stringify(state.crypto.transformSets)}`,
        `Crypto Map       : ${state.crypto.mapName || 'none'} (Peer: ${state.crypto.mapPeer || 'none'}, ACL: ${state.crypto.mapAcl || 'none'})`
      ].join('\n');
    }
    if (cmdLower === 'show running-config' || cmdLower === 'sh run' || cmdLower === 'show run') {
      return [
        'Building configuration...',
        `hostname ${state.hostname}`,
        state.noDomainLookup ? 'no ip domain-lookup' : '!',
        state.passwordEncryption ? 'service password-encryption' : '!',
        state.enableSecret ? `enable secret 9 $9$${state.enableSecret}` : '!',
        state.aaaNewModel ? 'aaa new-model' : '!',
        ...Object.entries(state.aaaLists).map(([k, v]) => `aaa authentication login ${k} ${v}`),
        ...Object.entries(state.vrfs).map(([vrf, rd]) => `ip vrf ${vrf}\n rd ${rd}`),
        ...Object.entries(state.interfaces).map(([name, inf]) => {
          const p = [`interface ${name}`];
          if (inf.vrf) p.push(` ip vrf forwarding ${inf.vrf}`);
          if (inf.dot1q) p.push(` encapsulation dot1Q ${inf.dot1q}`);
          if (inf.ip && inf.ip !== 'unassigned') p.push(` ip address ${inf.ip} ${inf.mask}`);
          if (inf.tunnelSource) p.push(` tunnel source ${inf.tunnelSource}\n tunnel destination ${inf.tunnelDest}\n tunnel mode ${inf.tunnelMode}`);
          if (inf.cryptoMap) p.push(` crypto map ${inf.cryptoMap}`);
          return p.join('\n');
        }),
        ...state.staticRoutes.map(r => `ip route ${r}`),
        'end'
      ].join('\n');
    }
    return null;
  }

  function processDeviceCommand(net, state, rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) return '';
    const tokens = trimmed.split(/\s+/);
    const lower = trimmed.toLowerCase().replace(/\s+/g, ' ');

    // Saisie interactive du modulus RSA (ex: 2048 après "crypto key generate rsa")
    if (state.awaitingRsaModulus) {
      const bits = parseInt(trimmed, 10);
      state.awaitingRsaModulus = false;
      if (isNaN(bits) || bits < 512) {
        return '% Invalid modulus size.';
      }
      state.rsaModulus = bits;
      return `% Generating ${bits} bit RSA keys, keys will be non-exportable...\n[OK] (elapsed time was 1 seconds)\n%SSH-5-ENABLED: SSH 1.99 has been enabled`;
    }

    if (lower === '?' || lower === 'help') {
      return `Mode actuel : ${getPromptString(state)}\nConsultez l'onglet "Notions -> Aide-Mémoire Commandes" ou cliquez sur "Indice" dans la liste des tâches à gauche.`;
    }

    // Navigation universelle end / exit
    if (lower === 'end') {
      if (state.cliMode !== 'user' && state.cliMode !== 'exec') {
        state.cliMode = 'exec';
        return '%SYS-5-CONFIG_I: Configured from console by console';
      }
      return '';
    }

    if (lower === 'exit') {
      if (state.cliMode === 'config') {
        state.cliMode = 'exec';
        return '';
      }
      if (state.cliMode.startsWith('config-')) {
        state.cliMode = 'config';
        return '';
      }
      if (state.cliMode === 'exec') {
        state.cliMode = 'user';
        return '';
      }
      return '';
    }

    if (state.cliMode.startsWith('config') && lower.startsWith('do ')) {
      const sub = lower.slice(3).trim();
      if (sub === 'wr' || sub === 'write' || sub === 'write memory' || sub.startsWith('copy run')) {
        state.saved = true;
        return 'Building configuration...\n[OK]';
      }
      const res = executeShowCommand(net, state, sub);
      if (res !== null) return res;
    }

    if (state.cliMode === 'user') {
      if (lower === 'enable' || lower === 'en') {
        state.cliMode = 'exec';
        return '';
      }
      const res = executeShowCommand(net, state, lower);
      if (res !== null) return res;
      return `% Vous êtes en mode ">", tapez "enable" (ou "en").`;
    }

    if (state.cliMode === 'exec') {
      if (lower === 'conf t' || lower === 'configure terminal' || lower === 'config t') {
        state.cliMode = 'config';
        return 'Enter configuration commands, one per line.  End with CNTL/Z.';
      }
      if (lower === 'wr' || lower === 'write' || lower === 'write memory' || lower.startsWith('copy run')) {
        state.saved = true;
        return 'Building configuration...\n[OK]';
      }
      const res = executeShowCommand(net, state, lower);
      if (res !== null) return res;
      return `% Tapez "configure terminal" (ou "conf t") pour configurer l'équipement.`;
    }

    // -------------------------------------------------------------------------
    // Sous-modes et Configuration Globale
    // -------------------------------------------------------------------------
    if (state.cliMode.startsWith('config')) {
      // Entrées dans les sous-modes (depuis config ou un autre sous-mode)
      const rangeMatch = lower.match(/^int(?:erface)?\s+range\s+([a-z]+)(\d+\/\d+\/)(\d+)\s*-\s*(\d+)$/i) ||
                         lower.match(/^int(?:erface)?\s+range\s+([a-z]+)(\d+\/)(\d+)\s*-\s*(\d+)$/i);
      if (rangeMatch) {
        const prefix = rangeMatch[1];
        const slot = rangeMatch[2];
        const startP = parseInt(rangeMatch[3], 10);
        const endP = parseInt(rangeMatch[4], 10);
        const list = [];
        for (let p = startP; p <= endP; p++) {
          const canon = normalizeInterfaceName(`${prefix}${slot}${p}`);
          ensureInterface(state, canon);
          list.push(canon);
        }
        state.selectedInterfaces = list;
        state.cliMode = 'config-if';
        return '';
      }

      const ifMatch = trimmed.match(/^int(?:erface)?\s+(.+)$/i);
      if (ifMatch && !/^range\s+/i.test(ifMatch[1])) {
        const canon = normalizeInterfaceName(ifMatch[1]);
        ensureInterface(state, canon);
        state.selectedInterfaces = [canon];
        state.cliMode = canon.includes('.') ? 'config-subif' : 'config-if';
        return '';
      }

      const vlanMatch = lower.match(/^vlan\s+(\d+)$/);
      if (vlanMatch) {
        const vid = parseInt(vlanMatch[1], 10);
        if (!state.vlans[vid]) state.vlans[vid] = `VLAN${String(vid).padStart(4, '0')}`;
        state.activeVlanId = vid;
        state.cliMode = 'config-vlan';
        return '';
      }

      if (lower.startsWith('line con')) {
        state.activeLine = 'con';
        state.cliMode = 'config-line';
        return '';
      }

      if (lower.startsWith('line vty')) {
        state.activeLine = 'vty';
        state.cliMode = 'config-line';
        return '';
      }

      const dhcpPoolMatch = trimmed.match(/^ip\s+dhcp\s+pool\s+(.+)$/i);
      if (dhcpPoolMatch) {
        const name = dhcpPoolMatch[1].trim();
        if (!state.dhcpPools[name]) state.dhcpPools[name] = {};
        state.activeDhcpPool = name;
        state.cliMode = 'config-dhcp';
        return '';
      }

      const extAclMatch = trimmed.match(/^ip\s+access-list\s+extended\s+(.+)$/i);
      if (extAclMatch) {
        const name = extAclMatch[1].trim();
        if (!state.extAcls[name]) state.extAcls[name] = [];
        state.activeExtAcl = name;
        state.cliMode = 'config-ext-nacl';
        return '';
      }

      const isakmpPolMatch = lower.match(/^crypto\s+isakmp\s+policy\s+(\d+)$/);
      if (isakmpPolMatch) {
        state.crypto.isakmpPolicy = parseInt(isakmpPolMatch[1], 10);
        state.cliMode = 'config-isakmp';
        return '';
      }

      const cmapMatch = trimmed.match(/^crypto\s+map\s+([A-Za-z0-9_-]+)\s+(\d+)\s+ipsec-isakmp$/i);
      if (cmapMatch) {
        state.crypto.mapName = cmapMatch[1];
        state.cliMode = 'config-crypto-map';
        return '% NOTE: This new crypto map will remain disabled until a peer and a valid access list have been configured.';
      }

      const vrfDefMatch = trimmed.match(/^(?:ip\s+vrf|vrf\s+definition)\s+([A-Za-z0-9_-]+)$/i);
      if (vrfDefMatch) {
        const vname = vrfDefMatch[1];
        if (!state.vrfs[vname]) state.vrfs[vname] = '';
        state.activeVrf = vname;
        state.cliMode = 'config-vrf';
        return '';
      }

      const ospfMatch = lower.match(/^router\s+ospf\s+(\d+)$/);
      if (ospfMatch) {
        state.ospf.processId = parseInt(ospfMatch[1], 10);
        state.activeRouterProto = 'ospf';
        state.cliMode = 'config-router';
        return '';
      }

      const eigrpMatch = lower.match(/^router\s+eigrp\s+(\d+)$/);
      if (eigrpMatch) {
        state.eigrp.asn = parseInt(eigrpMatch[1], 10);
        state.activeRouterProto = 'eigrp';
        state.cliMode = 'config-router';
        return '';
      }

      const bgpMatch = lower.match(/^router\s+bgp\s+(\d+)$/);
      if (bgpMatch) {
        state.bgp.asn = parseInt(bgpMatch[1], 10);
        state.activeRouterProto = 'bgp';
        state.cliMode = 'config-router';
        return '';
      }
    }

    // Sous-mode VLAN
    if (state.cliMode === 'config-vlan') {
      const m = trimmed.match(/^name\s+(.+)$/i);
      if (m && state.activeVlanId) {
        state.vlans[state.activeVlanId] = m[1].trim();
        return '';
      }
    }

    // Sous-mode LINE (console / vty)
    if (state.cliMode === 'config-line') {
      const target = state.activeLine === 'con' ? state.lineCon : state.lineVty;
      if (lower.startsWith('password ')) {
        target.password = tokens[1];
        return '';
      }
      if (lower === 'login') {
        target.login = true;
        return '';
      }
      if (lower === 'login local') {
        target.loginLocal = true;
        return '';
      }
      const authM = trimmed.match(/^login\s+authentication\s+(.+)$/i);
      if (authM) {
        target.loginAuth = authM[1].trim();
        return '';
      }
      if (lower === 'logging synchronous' || lower === 'logg sync') {
        target.loggingSync = true;
        return '';
      }
      if (lower.startsWith('transport input ')) {
        target.transportInput = lower.replace('transport input ', '').trim();
        return '';
      }
      if (lower.startsWith('exec-timeout ')) {
        target.execTimeout = parseInt(tokens[1], 10) || 6;
        return '';
      }
      const acM = lower.match(/^access-class\s+(\S+)\s+in$/);
      if (acM) {
        target.accessClass = acM[1];
        return '';
      }
    }

    // Sous-mode DHCP Pool
    if (state.cliMode === 'config-dhcp') {
      const pool = state.dhcpPools[state.activeDhcpPool];
      const netM = lower.match(/^network\s+(\d+\.\d+\.\d+\.\d+\s+\d+\.\d+\.\d+\.\d+)$/);
      if (netM && pool) {
        pool.network = netM[1];
        return '';
      }
      const gwM = lower.match(/^default-router\s+(\d+\.\d+\.\d+\.\d+)$/);
      if (gwM && pool) {
        pool.defaultRouter = gwM[1];
        return '';
      }
      const dnsM = lower.match(/^dns-server\s+(\d+\.\d+\.\d+\.\d+)$/);
      if (dnsM && pool) {
        pool.dnsServer = dnsM[1];
        return '';
      }
    }

    // Sous-mode Extended ACL
    if (state.cliMode === 'config-ext-nacl') {
      if (lower.startsWith('permit ') || lower.startsWith('deny ')) {
        state.extAcls[state.activeExtAcl].push(lower);
        return '';
      }
    }

    // Sous-mode ISAKMP Phase 1
    if (state.cliMode === 'config-isakmp') {
      if (lower.startsWith('encryption ')) {
        state.crypto.isakmpEnc = lower.replace('encryption ', '').trim();
        return '';
      }
      if (lower.startsWith('authentication ')) {
        state.crypto.isakmpAuth = lower.replace('authentication ', '').trim();
        return '';
      }
      if (lower.startsWith('group ')) {
        state.crypto.isakmpGroup = parseInt(tokens[1], 10);
        return '';
      }
      if (lower.startsWith('hash ')) return '';
    }

    // Sous-mode Crypto Map Phase 2
    if (state.cliMode === 'config-crypto-map') {
      if (lower.startsWith('description ')) return '';
      const peerM = lower.match(/^set\s+peer\s+(\d+\.\d+\.\d+\.\d+)$/);
      if (peerM) {
        state.crypto.mapPeer = peerM[1];
        return '';
      }
      const tsM = trimmed.match(/^set\s+transform-set\s+(.+)$/i);
      if (tsM) {
        state.crypto.mapTransform = tsM[1].trim();
        return '';
      }
      const aclM = trimmed.match(/^match\s+address\s+(.+)$/i);
      if (aclM) {
        state.crypto.mapAcl = aclM[1].trim();
        return '';
      }
    }

    // Sous-mode VRF
    if (state.cliMode === 'config-vrf') {
      const rdM = lower.match(/^rd\s+(\S+)$/);
      if (rdM && state.activeVrf) {
        state.vrfs[state.activeVrf] = rdM[1];
        return '';
      }
    }

    // Sous-mode INTERFACE & SUBINTERFACE
    if (state.cliMode === 'config-if' || state.cliMode === 'config-subif') {
      const targets = state.selectedInterfaces.map(n => ensureInterface(state, n));

      const dot1qM = lower.match(/^encapsulation\s+dot1q\s+(\d+)/);
      if (dot1qM) {
        targets.forEach(t => { t.dot1q = parseInt(dot1qM[1], 10); });
        return '';
      }

      const vrfFwdM = trimmed.match(/^(?:ip\s+)?vrf\s+forwarding\s+([A-Za-z0-9_-]+)$/i);
      if (vrfFwdM) {
        targets.forEach(t => {
          t.vrf = vrfFwdM[1];
          t.ip = 'unassigned';
        });
        return '% Interface IPv4 address removed due to enabling VRF';
      }

      const ipM = lower.match(/^ip\s+add(?:ress)?\s+(\d+\.\d+\.\d+\.\d+)\s+(\d+\.\d+\.\d+\.\d+)$/);
      if (ipM) {
        targets.forEach(t => { t.ip = ipM[1]; t.mask = ipM[2]; });
        return '';
      }

      if (lower === 'no shutdown' || lower === 'no shut') {
        targets.forEach(t => { t.status = 'up'; });
        return `%LINK-3-UPDOWN: Interface ${state.selectedInterfaces.join(', ')}, changed state to up`;
      }
      if (lower === 'shutdown' || lower === 'shut') {
        targets.forEach(t => { t.status = 'administratively down'; });
        return '';
      }
      if (lower.startsWith('description ') || lower.startsWith('desc ')) return '';

      if (lower === 'switchport mode access' || lower === 'sw mode acc' || lower === 'sw mode access') {
        targets.forEach(t => { t.mode = 'access'; });
        return '';
      }
      if (lower === 'switchport mode trunk' || lower === 'sw mode trunk') {
        targets.forEach(t => { t.mode = 'trunk'; });
        return '';
      }
      const accV = lower.match(/^sw(?:itchport)?\s+acc(?:ess)?\s+vlan\s+(\d+)$/);
      if (accV) {
        targets.forEach(t => { t.accessVlan = parseInt(accV[1], 10); });
        return '';
      }
      const natV = lower.match(/^sw(?:itchport)?\s+trunk\s+native\s+vlan\s+(\d+)$/);
      if (natV) {
        targets.forEach(t => { t.trunkNative = parseInt(natV[1], 10); });
        return '';
      }
      const allV = lower.match(/^sw(?:itchport)?\s+trunk\s+allowed\s+vlan\s+([\d,-]+)$/);
      if (allV) {
        targets.forEach(t => { t.allowedVlans = allV[1]; });
        return '';
      }
      if (lower === 'switchport nonegotiate' || lower === 'sw nonegotiate') {
        targets.forEach(t => { t.nonegotiate = true; });
        return '';
      }

      if (lower === 'spanning-tree portfast') {
        targets.forEach(t => { t.portfast = true; });
        return '';
      }
      if (lower === 'spanning-tree bpduguard enable') {
        targets.forEach(t => { t.bpduguard = true; });
        return '';
      }

      if (lower === 'switchport port-security' || lower === 'sw port-security') {
        targets.forEach(t => { t.portSec = true; });
        return '';
      }
      const psMax = lower.match(/^sw(?:itchport)?\s+port-security\s+maximum\s+(\d+)$/);
      if (psMax) {
        targets.forEach(t => { t.portSecMax = parseInt(psMax[1], 10); });
        return '';
      }
      if (lower.includes('port-security mac-address sticky')) {
        targets.forEach(t => { t.portSecSticky = true; });
        return '';
      }
      const psViol = lower.match(/^sw(?:itchport)?\s+port-security\s+violation\s+(protect|restrict|shutdown)$/);
      if (psViol) {
        targets.forEach(t => { t.portSecViolation = psViol[1]; });
        return '';
      }

      if (lower === 'ip dhcp snooping trust') {
        targets.forEach(t => { t.dhcpTrust = true; });
        return '';
      }
      if (lower === 'ip arp inspection trust') {
        targets.forEach(t => { t.daiTrust = true; });
        return '';
      }

      const cgM = lower.match(/^channel-group\s+(\d+)\s+mode\s+(active|passive|desirable|auto|on)$/);
      if (cgM) {
        const grp = parseInt(cgM[1], 10);
        targets.forEach(t => { t.channelGroup = grp; t.channelMode = cgM[2]; });
        ensureInterface(state, `Port-channel${grp}`);
        return `Creating a port-channel interface Port-channel ${grp}`;
      }

      if (lower === 'standby version 2') {
        targets.forEach(t => { t.hsrpVer = 2; });
        return '';
      }
      const sbIp = lower.match(/^standby\s+(\d+)\s+ip\s+(\d+\.\d+\.\d+\.\d+)$/);
      if (sbIp) {
        targets.forEach(t => { t.hsrpGroup = parseInt(sbIp[1], 10); t.hsrpIp = sbIp[2]; });
        return `%HSRP-5-STATECHANGE: Grp ${sbIp[1]} state Standby -> Active`;
      }
      const sbPr = lower.match(/^standby\s+(\d+)\s+priority\s+(\d+)$/);
      if (sbPr) {
        targets.forEach(t => { t.hsrpPrio = parseInt(sbPr[2], 10); });
        return '';
      }
      const sbPe = lower.match(/^standby\s+(\d+)\s+preempt$/);
      if (sbPe) {
        targets.forEach(t => { t.hsrpPreempt = true; });
        return '';
      }

      const hlpM = lower.match(/^ip\s+helper-address\s+(\d+\.\d+\.\d+\.\d+)$/);
      if (hlpM) {
        targets.forEach(t => { t.helperAddress = hlpM[1]; });
        return '';
      }

      const oCost = lower.match(/^ip\s+ospf\s+cost\s+(\d+)$/);
      if (oCost) {
        targets.forEach(t => { t.ospfCost = parseInt(oCost[1], 10); });
        return '';
      }
      const oHel = lower.match(/^ip\s+ospf\s+hello-interval\s+(\d+)$/);
      if (oHel) {
        targets.forEach(t => { t.ospfHello = parseInt(oHel[1], 10); });
        return '';
      }
      const oDead = lower.match(/^ip\s+ospf\s+dead-interval\s+(\d+)$/);
      if (oDead) {
        targets.forEach(t => { t.ospfDead = parseInt(oDead[1], 10); });
        return '';
      }

      const aclGrp = trimmed.match(/^ip\s+access-group\s+(\S+)\s+(in|out)$/i);
      if (aclGrp) {
        targets.forEach(t => { t.aclIn = aclGrp[1]; });
        return '';
      }

      if (lower === 'ip nat inside') {
        targets.forEach(t => { t.natSide = 'inside'; });
        return '';
      }
      if (lower === 'ip nat outside') {
        targets.forEach(t => { t.natSide = 'outside'; });
        return '';
      }

      const tSrc = trimmed.match(/^tunnel\s+source\s+(.+)$/i);
      if (tSrc) {
        targets.forEach(t => { t.tunnelSource = normalizeInterfaceName(tSrc[1]); });
        return '';
      }
      const tDst = lower.match(/^tunnel\s+destination\s+(\d+\.\d+\.\d+\.\d+)$/);
      if (tDst) {
        targets.forEach(t => { t.tunnelDest = tDst[1]; });
        return '%LINEPROTO-5-UPDOWN: Line protocol on Interface Tunnel0, changed state to up';
      }
      if (lower === 'tunnel mode gre ip') {
        targets.forEach(t => { t.tunnelMode = 'gre ip'; });
        return '';
      }

      const cmApp = trimmed.match(/^crypto\s+map\s+(.+)$/i);
      if (cmApp) {
        targets.forEach(t => { t.cryptoMap = cmApp[1].trim(); });
        return '%CRYPTO-6-ISAKMP_ON_OFF: ISAKMP is ON';
      }
    }

    // Sous-mode ROUTER (OSPF / EIGRP / BGP)
    if (state.cliMode === 'config-router') {
      if (state.activeRouterProto === 'ospf') {
        const rid = lower.match(/^router-id\s+(\d+\.\d+\.\d+\.\d+)$/);
        if (rid) { state.ospf.routerId = rid[1]; return ''; }
        const netM = lower.match(/^network\s+(\d+\.\d+\.\d+\.\d+)\s+(\d+\.\d+\.\d+\.\d+)\s+area\s+(\d+)$/);
        if (netM) {
          const entry = `${netM[1]} ${netM[2]} area ${netM[3]}`;
          if (!state.ospf.networks.includes(entry)) state.ospf.networks.push(entry);
          return '';
        }
        const passM = trimmed.match(/^passive-interface\s+(.+)$/i);
        if (passM) {
          const canon = normalizeInterfaceName(passM[1]);
          if (!state.ospf.passiveInterfaces.includes(canon)) state.ospf.passiveInterfaces.push(canon);
          return '';
        }
        if (lower === 'default-information originate') {
          state.ospf.defaultOriginate = true;
          return '';
        }
      }

      if (state.activeRouterProto === 'eigrp') {
        const rid = lower.match(/^(?:eigrp\s+)?router-id\s+(\d+\.\d+\.\d+\.\d+)$/);
        if (rid) { state.eigrp.routerId = rid[1]; return ''; }
        const netM = lower.match(/^network\s+(\d+\.\d+\.\d+\.\d+)(?:\s+(\d+\.\d+\.\d+\.\d+))?$/);
        if (netM) {
          const entry = netM[2] ? `${netM[1]} ${netM[2]}` : netM[1];
          if (!state.eigrp.networks.includes(entry)) state.eigrp.networks.push(entry);
          return '';
        }
        if (lower === 'no auto-summary') {
          state.eigrp.noAutoSummary = true;
          return '';
        }
      }

      if (state.activeRouterProto === 'bgp') {
        const rid = lower.match(/^(?:bgp\s+)?router-id\s+(\d+\.\d+\.\d+\.\d+)$/);
        if (rid) { state.bgp.routerId = rid[1]; return ''; }
        const nbM = lower.match(/^neighbor\s+(\d+\.\d+\.\d+\.\d+)\s+remote-as\s+(\d+)$/);
        if (nbM) {
          if (!state.bgp.neighbors[nbM[1]]) state.bgp.neighbors[nbM[1]] = {};
          state.bgp.neighbors[nbM[1]].remoteAs = parseInt(nbM[2], 10);
          return `%BGP-5-ADJCHANGE: neighbor ${nbM[1]} Up`;
        }
        const netM = lower.match(/^network\s+(\d+\.\d+\.\d+\.\d+)\s+mask\s+(\d+\.\d+\.\d+\.\d+)$/);
        if (netM) {
          const entry = `${netM[1]} mask ${netM[2]}`;
          if (!state.bgp.networks.includes(entry)) state.bgp.networks.push(entry);
          return '';
        }
      }
    }

    // Commandes GLOBAL CONFIG
    if (state.cliMode.startsWith('config')) {
      const hostM = trimmed.match(/^hostname\s+([A-Za-z0-9_-]+)$/i);
      if (hostM) { state.hostname = hostM[1]; return ''; }

      if (lower === 'no ip domain-lookup' || lower === 'no ip domain lookup') {
        state.noDomainLookup = true;
        return '';
      }

      const secM = trimmed.match(/^enable\s+secret\s+(.+)$/i);
      if (secM) { state.enableSecret = secM[1].trim(); return ''; }

      if (lower === 'service password-encryption') {
        state.passwordEncryption = true;
        return '';
      }

      if (lower.startsWith('banner motd ')) {
        state.bannerMotd = trimmed.slice(12);
        return '';
      }

      const domM = trimmed.match(/^ip\s+domain-name\s+(.+)$/i);
      if (domM) { state.domainName = domM[1].trim(); return ''; }

      const userM = trimmed.match(/^username\s+(\S+)\s+(?:secret|password)\s+(.+)$/i);
      if (userM) { state.users[userM[1]] = userM[2].trim(); return ''; }

      if (lower.startsWith('crypto key generate rsa')) {
        const modInline = lower.match(/modulus\s+(\d+)/);
        if (modInline) {
          state.rsaModulus = parseInt(modInline[1], 10);
          return `% Generating ${state.rsaModulus} bit RSA keys...\n[OK]`;
        }
        state.awaitingRsaModulus = true;
        return 'The name for the keys will be: ' + state.hostname + '.' + (state.domainName || 'cisco.com') + '\nChoose the size of the key modulus in the range of 360 to 4096 for your General Purpose Keys.';
      }

      if (lower === 'aaa new-model') {
        state.aaaNewModel = true;
        return '';
      }

      const aaaAuthM = trimmed.match(/^aaa\s+authentication\s+login\s+(\S+)\s+(.+)$/i);
      if (aaaAuthM) {
        state.aaaLists[aaaAuthM[1]] = aaaAuthM[2].toLowerCase().trim();
        return '';
      }

      if (lower === 'ip routing') {
        state.ipRouting = true;
        return '';
      }

      const gwM = lower.match(/^ip\s+default-gateway\s+(\d+\.\d+\.\d+\.\d+)$/);
      if (gwM) { state.defaultGateway = gwM[1]; return ''; }

      if (lower.startsWith('ip dhcp excluded-address ')) {
        state.dhcpExcluded.push(lower.replace('ip dhcp excluded-address ', '').trim());
        return '';
      }

      if (lower === 'spanning-tree mode rapid-pvst') {
        state.stpMode = 'rapid-pvst';
        return '';
      }

      const stpRootM = lower.match(/^spanning-tree\s+vlan\s+([\d,-]+)\s+root\s+primary$/);
      if (stpRootM) {
        stpRootM[1].split(',').forEach(v => state.stpRootVlans.push(parseInt(v, 10)));
        return '';
      }

      if (lower === 'ip dhcp snooping') {
        state.security.dhcpSnooping = true;
        return '';
      }

      const snoopV = lower.match(/^ip\s+dhcp\s+snooping\s+vlan\s+([\d,-]+)$/);
      if (snoopV) {
        snoopV[1].split(',').forEach(v => {
          const id = parseInt(v, 10);
          if (!state.security.dhcpSnoopingVlans.includes(id)) state.security.dhcpSnoopingVlans.push(id);
        });
        return '';
      }

      const daiV = lower.match(/^ip\s+arp\s+inspection\s+vlan\s+([\d,-]+)$/);
      if (daiV) {
        daiV[1].split(',').forEach(v => {
          const id = parseInt(v, 10);
          if (!state.security.daiVlans.includes(id)) state.security.daiVlans.push(id);
        });
        return '';
      }

      const stdAclM = lower.match(/^access-list\s+(\d+)\s+(?:permit|deny)\s+(.+)$/);
      if (stdAclM) {
        state.stdAcls[parseInt(stdAclM[1], 10)] = stdAclM[2].trim();
        return '';
      }

      if (lower.startsWith('ip nat inside source list ') && lower.includes('overload')) {
        state.natOverload = true;
        return '';
      }

      const natStatM = lower.match(/^ip\s+nat\s+inside\s+source\s+static\s+(\d+\.\d+\.\d+\.\d+)\s+(\d+\.\d+\.\d+\.\d+)$/);
      if (natStatM) {
        state.natStatic[natStatM[1]] = natStatM[2];
        return '';
      }

      const rtM = lower.match(/^ip\s+route\s+(\d+\.\d+\.\d+\.\d+\s+\d+\.\d+\.\d+\.\d+\s+\S+(?:\s+\d+)?)$/);
      if (rtM) {
        if (!state.staticRoutes.includes(rtM[1])) state.staticRoutes.push(rtM[1]);
        return '';
      }

      const isakmpKeyM = trimmed.match(/^crypto\s+isakmp\s+key\s+(\S+)\s+address\s+(\d+\.\d+\.\d+\.\d+)$/i);
      if (isakmpKeyM) {
        state.crypto.keys[isakmpKeyM[2]] = isakmpKeyM[1];
        return '';
      }

      const tsDefM = trimmed.match(/^crypto\s+ipsec\s+transform-set\s+(\S+)\s+(.+)$/i);
      if (tsDefM) {
        state.crypto.transformSets[tsDefM[1]] = tsDefM[2].toLowerCase().trim();
        return '';
      }

      if (lower.startsWith('license boot level ')) return '% License boot level updated.';
      if (lower.startsWith('security password min-length ')) {
        state.hardening.minLength = parseInt(tokens[3], 10);
        return '';
      }
      if (lower.startsWith('login block-for ')) {
        state.hardening.blockFor = lower;
        return '';
      }
      if (lower.startsWith('login delay ') || lower.startsWith('ip ssh ')) return '';

      const ntpM = lower.match(/^ntp\s+server\s+(\d+\.\d+\.\d+\.\d+)$/);
      if (ntpM) { state.services.ntpServer = ntpM[1]; return ''; }

      if (lower.startsWith('service timestamps log')) {
        state.services.timestamps = true;
        return '';
      }

      const logHostM = lower.match(/^logging\s+(?:host\s+)?(\d+\.\d+\.\d+\.\d+)$/);
      if (logHostM) { state.services.syslogHost = logHostM[1]; return ''; }

      const logTrapM = lower.match(/^logging\s+trap\s+(\S+)$/);
      if (logTrapM) { state.services.syslogTrap = logTrapM[1]; return ''; }

      const snmpGrpM = trimmed.match(/^snmp-server\s+group\s+(\S+)\s+v3\s+priv$/i);
      if (snmpGrpM) { state.services.snmpGroup = snmpGrpM[1]; return ''; }

      const snmpUsrM = trimmed.match(/^snmp-server\s+user\s+(\S+)\s+(\S+)\s+v3\s+auth\s+sha\s+\S+\s+priv\s+aes\s+128\s+\S+$/i);
      if (snmpUsrM) { state.services.snmpUser = snmpUsrM[1]; return ''; }
    }

    return `% Invalid input detected at '^' marker. (Mode actuel : "${getPromptString(state)}" — vérifiez la syntaxe ou cliquez sur "Indice")`;
  }

  // ===========================================================================
  // 4. ARBRE SYNTAXIQUE CISCO IOS (Autocomplétion TAB & Aide contextuelle "?")
  // ===========================================================================

  function kw(token, desc, children = [], cr = false) {
    return { token, desc, isParam: false, cr, children };
  }

  function param(token, desc, children = [], cr = false) {
    return { token, desc, isParam: true, cr, children };
  }

  const SHOW_TREE = [
    kw('ip', 'IP information', [
      kw('interface', 'IP interface status and configuration', [
        kw('brief', 'Brief summary of IP status and configuration', [], true)
      ], true),
      kw('route', 'IP routing table', [
        kw('ospf', 'Display OSPF routes only', [], true)
      ], true),
      kw('ospf', 'OSPF information', [
        kw('neighbor', 'Neighbor list', [], true),
        kw('interface', 'Interface information', [], true)
      ], true),
      kw('bgp', 'BGP information', [
        kw('summary', 'Summary of BGP neighbor status', [], true)
      ], true),
      kw('dhcp', 'DHCP information', [
        kw('snooping', 'DHCP snooping status and trusted ports', [], true)
      ]),
      kw('nat', 'IP NAT information', [
        kw('translations', 'Translation entries', [], true),
        kw('statistics', 'Translation statistics', [], true)
      ])
    ]),
    kw('running-config', 'Current operating configuration', [], true),
    kw('vlan', 'VTP VLAN status', [
      kw('brief', 'VTP all VLAN status in brief', [], true)
    ], true),
    kw('interfaces', 'Interface status and configuration', [
      kw('trunk', 'Show interface trunk information', [], true)
    ]),
    kw('etherchannel', 'EtherChannel information', [
      kw('summary', 'One-line summary per channel-group', [], true)
    ], true),
    kw('standby', 'Hot Standby Router Protocol (HSRP) information', [
      kw('brief', 'Brief output of standby state', [], true)
    ], true),
    kw('port-security', 'Show secure port information', [], true),
    kw('crypto', 'Encryption module information', [
      kw('isakmp', 'ISAKMP status', [kw('sa', 'ISAKMP Security Associations', [], true)], true),
      kw('ipsec', 'IPsec status', [kw('sa', 'IPsec Security Associations', [], true)], true)
    ], true),
    kw('version', 'System hardware and software status', [], true)
  ];

  function buildInterfaceNamesBranch(state) {
    const dynamicIfs = Object.keys(state.interfaces || {}).map(ifName =>
      kw(ifName, `Interface ${ifName}`, [], true)
    );
    return [
      ...dynamicIfs,
      kw('GigabitEthernet0/0/0', 'GigabitEthernet IEEE 802.3z', [], true),
      kw('GigabitEthernet0/0/1', 'GigabitEthernet IEEE 802.3z', [], true),
      kw('GigabitEthernet0/0/1.10', 'GigabitEthernet Subinterface 802.1Q', [], true),
      kw('GigabitEthernet0/0', 'GigabitEthernet IEEE 802.3z', [], true),
      kw('GigabitEthernet0/1', 'GigabitEthernet IEEE 802.3z', [], true),
      kw('GigabitEthernet0/24', 'GigabitEthernet IEEE 802.3z', [], true),
      kw('GigabitEthernet1/0/1', 'GigabitEthernet IEEE 802.3z', [], true),
      kw('GigabitEthernet1/0/24', 'GigabitEthernet IEEE 802.3z', [], true),
      kw('Serial0/1/0', 'Serial WAN interface', [], true),
      kw('Loopback0', 'Loopback interface', [], true),
      kw('Port-channel1', 'Ethernet Channel of interfaces', [], true),
      kw('Tunnel0', 'Tunnel interface (GRE/IPsec)', [], true),
      kw('vlan', 'Catalyst Vlans (SVI)', [
        param('<1-4094>', 'Vlan interface number (ex: 1, 10)', [], true)
      ]),
      kw('range', 'Interface range command', [
        param('g1/0/1-10', 'Port range (ex: g1/0/1-10, g1/0/21-22, gi0/1 - 2)', [], true)
      ])
    ];
  }

  function getCommandTreeForMode(state) {
    if (state.kind === 'pc') {
      return [
        kw('ipconfig', 'Display IPv4 address, mask and default gateway', [
          kw('/all', 'Display full TCP/IP configuration', [], true)
        ], true),
        kw('ping', 'Send ICMP Echo request to target IP', [
          param('A.B.C.D', 'Destination IPv4 address', [], true)
        ]),
        kw('tracert', 'Trace route to target IP', [
          param('A.B.C.D', 'Destination IPv4 address', [], true)
        ]),
        kw('arp', 'Display ARP cache', [
          kw('-a', 'Show current ARP entries', [], true)
        ]),
        kw('clear', 'Clear terminal screen', [], true)
      ];
    }

    if (state.cliMode === 'user') {
      return [
        kw('enable', 'Turn on privileged commands', [], true),
        kw('show', 'Show running system information', SHOW_TREE),
        kw('ping', 'Send echo messages', [
          param('A.B.C.D', 'Target IP address', [], true)
        ]),
        kw('exit', 'Disconnect from console', [], true)
      ];
    }

    if (state.cliMode === 'exec') {
      return [
        kw('configure', 'Enter configuration mode', [
          kw('terminal', 'Configure from the terminal', [], true)
        ]),
        kw('show', 'Show running system information', SHOW_TREE),
        kw('copy', 'Copy from one file to another', [
          kw('running-config', 'Copy from current system configuration', [
            kw('startup-config', 'Copy to startup configuration (NVRAM)', [], true)
          ])
        ]),
        kw('write', 'Write running configuration to memory (NVRAM)', [
          kw('memory', 'Write to NV memory', [], true)
        ], true),
        kw('ping', 'Send echo messages', [
          param('A.B.C.D', 'Target IP address', [], true)
        ]),
        kw('disable', 'Turn off privileged commands', [], true),
        kw('clear', 'Clear terminal screen', [], true)
      ];
    }

    if (state.cliMode === 'config-vlan') {
      return [
        kw('name', 'Ascii name of the VLAN', [
          param('WORD', 'The ASCII name for the VLAN (ex: ADMIN, USERS, SERVERS)', [], true)
        ]),
        kw('exit', 'Apply changes and exit from VLAN submode', [], true),
        kw('end', 'Exit to Privileged EXEC mode', [], true)
      ];
    }

    if (state.cliMode === 'config-line') {
      return [
        kw('password', 'Set a password for the line', [
          param('WORD', 'The cleartext line password', [], true)
        ]),
        kw('login', 'Enable password checking', [
          kw('local', 'Local password checking (username/secret)', [], true),
          kw('authentication', 'Authentication parameters through AAA', [
            kw('default', 'Use the default AAA authentication list', [], true),
            param('WORD', 'Named AAA authentication list (ex: SSH-LOGIN)', [], true)
          ])
        ], true),
        kw('logging', 'Modify message logging facilities', [
          kw('synchronous', 'Synchronized message output', [], true)
        ]),
        kw('transport', 'Define transport protocols for line', [
          kw('input', 'Define which protocols to use when connecting to the terminal server', [
            kw('ssh', 'TCP/IP SSH protocol', [], true),
            kw('telnet', 'TCP/IP Telnet protocol', [], true),
            kw('all', 'All protocols', [], true),
            kw('none', 'No protocols', [], true)
          ])
        ]),
        kw('exec-timeout', 'Set the EXEC timeout', [
          param('<0-35791>', 'Timeout in minutes (ex: 6)', [
            param('<0-2147483>', 'Timeout in seconds', [], true)
          ], true)
        ]),
        kw('access-class', 'Filter connections based on an IP access list', [
          param('<1-199>', 'IP access list number or name (ex: 10)', [
            kw('in', 'Filter incoming connections', [], true),
            kw('out', 'Filter outgoing connections', [], true)
          ])
        ]),
        kw('exit', 'Exit from line configuration mode', [], true),
        kw('end', 'Exit to Privileged EXEC mode', [], true)
      ];
    }

    if (state.cliMode === 'config-dhcp') {
      return [
        kw('network', 'Network number and mask for DHCP pool', [
          param('A.B.C.D', 'Network number (ex: 192.168.10.0)', [
            param('A.B.C.D', 'Subnet mask (ex: 255.255.255.0)', [], true)
          ])
        ]),
        kw('default-router', 'Default routers (Default Gateway)', [
          param('A.B.C.D', 'Default router IPv4 address (ex: 192.168.10.1)', [], true)
        ]),
        kw('dns-server', 'DNS servers', [
          param('A.B.C.D', 'DNS server IPv4 address (ex: 8.8.8.8)', [], true)
        ]),
        kw('exit', 'Exit from DHCP pool configuration mode', [], true),
        kw('end', 'Exit to Privileged EXEC mode', [], true)
      ];
    }

    if (state.cliMode === 'config-ext-nacl') {
      return [
        kw('permit', 'Specify packets to forward', [
          kw('tcp', 'Transmission Control Protocol', [
            kw('host', 'A single source host', [
              param('A.B.C.D', 'Source host IP (ex: 192.168.1.10)', [
                kw('host', 'A single destination host', [
                  param('A.B.C.D', 'Destination host IP (ex: 64.101.255.254)', [
                    kw('eq', 'Match only packets on a given port number', [
                      param('PORT', 'Port number (ex: 443, 80, 22)', [], true)
                    ])
                  ])
                ])
              ])
            ]),
            kw('any', 'Any source host', [kw('any', 'Any destination host', [], true)])
          ]),
          kw('ip', 'Any Internet Protocol', [
            kw('any', 'Any source host', [
              kw('any', 'Any destination host', [], true)
            ])
          ]),
          kw('icmp', 'Internet Control Message Protocol', [
            kw('any', 'Any source host', [kw('any', 'Any destination host', [], true)])
          ])
        ]),
        kw('deny', 'Specify packets to reject', [
          kw('icmp', 'Internet Control Message Protocol', [
            kw('any', 'Any source host', [
              kw('any', 'Any destination host', [], true)
            ])
          ]),
          kw('ip', 'Any Internet Protocol', [
            kw('any', 'Any source host', [
              kw('any', 'Any destination host', [], true)
            ])
          ])
        ]),
        kw('exit', 'Exit from access-list configuration mode', [], true),
        kw('end', 'Exit to Privileged EXEC mode', [], true)
      ];
    }

    if (state.cliMode === 'config-isakmp') {
      return [
        kw('encryption', 'Set encryption algorithm for protection suite', [
          kw('aes', 'AES - Advanced Encryption Standard', [
            kw('128', '128 bit keys', [], true),
            kw('192', '192 bit keys', [], true),
            kw('256', '256 bit keys', [], true)
          ], true),
          kw('3des', 'Three key triple DES', [], true)
        ]),
        kw('authentication', 'Set authentication method for protection suite', [
          kw('pre-share', 'Pre-Shared Key', [], true),
          kw('rsa-sig', 'Rivest-Shamir-Adleman Signature', [], true)
        ]),
        kw('group', 'Set the Diffie-Hellman group', [
          kw('2', 'Diffie-Hellman group 2 (1024 bit)', [], true),
          kw('5', 'Diffie-Hellman group 5 (1536 bit)', [], true),
          kw('14', 'Diffie-Hellman group 14 (2048 bit)', [], true)
        ]),
        kw('hash', 'Set hash algorithm for protection suite', [
          kw('sha', 'SHA-1', [], true),
          kw('sha256', 'SHA-256', [], true)
        ]),
        kw('exit', 'Exit from ISAKMP protection suite configuration mode', [], true),
        kw('end', 'Exit to Privileged EXEC mode', [], true)
      ];
    }

    if (state.cliMode === 'config-crypto-map') {
      return [
        kw('description', 'Description of the crypto map statement policy', [
          param('LINE', 'Up to 240 characters describing this policy', [], true)
        ]),
        kw('set', 'Set values for encryption/decryption', [
          kw('peer', 'Allowed Encryption/Decryption peer', [
            param('A.B.C.D', 'IPv4 address of peer (ex: 10.2.2.2, 10.1.1.2)', [], true)
          ]),
          kw('transform-set', 'Specify list of transform sets in priority order', [
            param('WORD', 'Transform-set name (ex: VPN-SET)', [], true)
          ])
        ]),
        kw('match', 'Match values', [
          kw('address', 'Match address of packet', [
            param('<100-199>', 'Access-list number or name (ex: 110)', [], true)
          ])
        ]),
        kw('exit', 'Exit from crypto map configuration mode', [], true),
        kw('end', 'Exit to Privileged EXEC mode', [], true)
      ];
    }

    if (state.cliMode === 'config-vrf') {
      return [
        kw('rd', 'Specify Route Distinguisher', [
          param('ASN:nn', 'Route Distinguisher (ex: 65001:1)', [], true)
        ]),
        kw('exit', 'Exit from VRF configuration mode', [], true),
        kw('end', 'Exit to Privileged EXEC mode', [], true)
      ];
    }

    if (state.cliMode === 'config-router') {
      if (state.activeRouterProto === 'ospf') {
        return [
          kw('router-id', 'router-id for this OSPF process', [
            param('A.B.C.D', 'OSPF router-id in IP address format (ex: 1.1.1.1, 2.2.2.2)', [], true)
          ]),
          kw('network', 'Enable routing on an IP network', [
            param('A.B.C.D', 'Network number (ex: 192.168.1.0, 10.0.12.0)', [
              param('A.B.C.D', 'OSPF wild card bits (ex: 0.0.0.255, 0.0.0.3)', [
                kw('area', 'Set the OSPF area ID', [
                  param('<0-4294967295>', 'OSPF area ID as a decimal value (ex: 0, 20)', [], true)
                ])
              ])
            ])
          ]),
          kw('passive-interface', 'Suppress routing updates on an interface', buildInterfaceNamesBranch(state)),
          kw('default-information', 'Control distribution of default information', [
            kw('originate', 'Distribute a default route (0.0.0.0/0)', [], true)
          ]),
          kw('exit', 'Exit from routing protocol configuration mode', [], true),
          kw('end', 'Exit to Privileged EXEC mode', [], true)
        ];
      }
      if (state.activeRouterProto === 'eigrp') {
        return [
          kw('eigrp', 'EIGRP specific commands', [
            kw('router-id', 'router-id for this EIGRP process', [
              param('A.B.C.D', 'EIGRP router-id (ex: 1.1.1.1)', [], true)
            ])
          ]),
          kw('network', 'Enable routing on an IP network', [
            param('A.B.C.D', 'Network number (ex: 192.168.1.0)', [
              param('A.B.C.D', 'EIGRP wild card bits (ex: 0.0.0.255)', [], true)
            ], true)
          ]),
          kw('no', 'Negate a command or set its defaults', [
            kw('auto-summary', 'Disable automatic network number summarization', [], true)
          ]),
          kw('exit', 'Exit from routing protocol configuration mode', [], true),
          kw('end', 'Exit to Privileged EXEC mode', [], true)
        ];
      }
      // BGP
      return [
        kw('bgp', 'BGP specific commands', [
          kw('router-id', 'Override configured router identifier', [
            param('A.B.C.D', 'Manually configured router identifier (ex: 1.1.1.1)', [], true)
          ])
        ]),
        kw('neighbor', 'Specify a neighbor router', [
          param('A.B.C.D', 'Neighbor IPv4 address (ex: 10.1.1.2, 203.0.113.2)', [
            kw('remote-as', 'Specify a BGP neighbor AS number', [
              param('<1-65535>', 'AS of remote neighbor (ex: 65002, 65001)', [], true)
            ]),
            kw('update-source', 'Source of routing updates', buildInterfaceNamesBranch(state)),
            kw('next-hop-self', 'Disable the next hop calculation for this neighbor', [], true)
          ])
        ]),
        kw('network', 'Specify a network to announce via BGP', [
          param('A.B.C.D', 'Network number (ex: 192.168.1.0)', [
            kw('mask', 'Network mask', [
              param('A.B.C.D', 'Network mask (ex: 255.255.255.0)', [], true)
            ])
          ])
        ]),
        kw('exit', 'Exit from routing protocol configuration mode', [], true),
        kw('end', 'Exit to Privileged EXEC mode', [], true)
      ];
    }

    if (state.cliMode === 'config-if' || state.cliMode === 'config-subif') {
      return [
        kw('ip', 'Interface Internet Protocol config commands', [
          kw('address', 'Set the IP address of an interface', [
            param('A.B.C.D', 'IP address (ex: 192.168.1.1)', [
              param('A.B.C.D', 'IP subnet mask (ex: 255.255.255.0)', [], true)
            ])
          ]),
          kw('access-group', 'Specify access control for packets', [
            param('WORD', 'Access-list name or number (ex: FILTRE_WAN)', [
              kw('in', 'inbound packets', [], true),
              kw('out', 'outbound packets', [], true)
            ])
          ]),
          kw('dhcp', 'Configure DHCP parameters for this interface', [
            kw('snooping', 'DHCP Snooping configuration', [
              kw('trust', 'DHCP Snooping trust config', [], true)
            ])
          ]),
          kw('arp', 'Configure ARP parameters', [
            kw('inspection', 'Arp Inspection configuration', [
              kw('trust', 'Configure Trust state', [], true)
            ])
          ]),
          kw('helper-address', 'Specify a destination address for UDP broadcasts (DHCP relay)', [
            param('A.B.C.D', 'IP destination address (ex: 10.0.0.254)', [], true)
          ]),
          kw('nat', 'NAT interface commands', [
            kw('inside', 'Inside interface for address translation', [], true),
            kw('outside', 'Outside interface for address translation', [], true)
          ]),
          kw('ospf', 'OSPF interface commands', [
            kw('cost', 'Interface cost', [param('<1-65535>', 'Cost value (ex: 50)', [], true)]),
            kw('hello-interval', 'Time between HELLO packets', [param('<1-65535>', 'Seconds (ex: 5)', [], true)]),
            kw('dead-interval', 'Interval after which a neighbor is declared dead', [param('<1-65535>', 'Seconds (ex: 20)', [], true)])
          ]),
          kw('vrf', 'VPN Routing/Forwarding parameters on the interface', [
            kw('forwarding', 'Configure forwarding table', [
              param('WORD', 'VRF name (ex: CLIENT_A)', [], true)
            ])
          ])
        ]),
        kw('no', 'Negate a command or set its defaults', [
          kw('shutdown', 'Enable the selected interface', [], true)
        ]),
        kw('shutdown', 'Shutdown the selected interface', [], true),
        kw('description', 'Interface specific description', [
          param('LINE', 'Up to 200 characters describing this interface', [], true)
        ]),
        kw('encapsulation', 'Set encapsulation type for an interface', [
          kw('dot1Q', 'IEEE 802.1Q Virtual LAN', [
            param('<1-4094>', 'IEEE 802.1Q VLAN ID (ex: 10)', [], true)
          ])
        ]),
        kw('switchport', 'Set switching mode characteristics', [
          kw('mode', 'Set trunking mode of the interface', [
            kw('access', 'Set trunking mode to ACCESS unconditionally', [], true),
            kw('trunk', 'Set trunking mode to TRUNK unconditionally', [], true)
          ]),
          kw('access', 'Set access mode characteristics of the interface', [
            kw('vlan', 'Set VLAN when interface is in access mode', [
              param('<1-4094>', 'VLAN ID of the VLAN when this port is in access mode (ex: 10)', [], true)
            ])
          ]),
          kw('trunk', 'Set trunking characteristics of the interface', [
            kw('native', 'Set trunking native characteristics when interface is in trunking mode', [
              kw('vlan', 'Set native VLAN when interface is in trunking mode', [
                param('<1-4094>', 'VLAN ID of the native VLAN (ex: 99)', [], true)
              ])
            ]),
            kw('allowed', 'Set allowed VLAN characteristics when interface is in trunking mode', [
              kw('vlan', 'Set allowed VLANs when interface is in trunking mode', [
                param('VLAN-LIST', 'VLAN IDs of the allowed VLANs (ex: 10,20,99)', [], true)
              ])
            ])
          ]),
          kw('nonegotiate', 'Device will not engage in negotiation protocol on this interface (DTP off)', [], true),
          kw('port-security', 'Security related command', [
            kw('maximum', 'Max secure addresses', [
              param('<1-4097>', 'Maximum addresses (ex: 2)', [], true)
            ]),
            kw('mac-address', 'Secure mac address', [
              kw('sticky', 'Configure dynamic secure addresses as sticky', [], true)
            ]),
            kw('violation', 'Security violation mode', [
              kw('protect', 'Security violation protect mode', [], true),
              kw('restrict', 'Security violation restrict mode', [], true),
              kw('shutdown', 'Security violation shutdown mode', [], true)
            ])
          ], true)
        ]),
        kw('spanning-tree', 'Spanning Tree Subsystem', [
          kw('portfast', 'Enable an interface to move directly to forwarding on link up', [], true),
          kw('bpduguard', 'Don\'t accept BPDUs on this interface', [
            kw('enable', 'Enable BPDU guard for this interface', [], true)
          ])
        ]),
        kw('channel-group', 'EtherChannel/port bundling configuration', [
          param('<1-64>', 'Channel group number (ex: 1)', [
            kw('mode', 'EtherChannel Mode of the interface', [
              kw('active', 'Enable LACP unconditionally', [], true),
              kw('passive', 'Enable LACP only if a LACP device is detected', [], true),
              kw('desirable', 'Enable PAgP unconditionally', [], true),
              kw('auto', 'Enable PAgP only if a PAgP device is detected', [], true),
              kw('on', 'Enable EtherChannel only (Static)', [], true)
            ])
          ])
        ]),
        kw('standby', 'HSRP interface configuration commands', [
          kw('version', 'HSRP version', [
            kw('1', 'HSRPv1', [], true),
            kw('2', 'HSRPv2', [], true)
          ]),
          param('<0-4095>', 'HSRP group number (ex: 1, 10)', [
            kw('ip', 'Enable HSRP and set the virtual IP address', [
              param('A.B.C.D', 'Virtual IPv4 address (ex: 192.168.1.254)', [], true)
            ]),
            kw('priority', 'Priority value', [
              param('<0-255>', 'Priority value (default 100, ex: 110, 150)', [], true)
            ]),
            kw('preempt', 'Overthrow lower priority Active routers', [], true)
          ])
        ]),
        kw('tunnel', 'Protocol-over-Protocol tunneling', [
          kw('source', 'Source of tunnel packets', buildInterfaceNamesBranch(state)),
          kw('destination', 'Destination of tunnel packets', [
            param('A.B.C.D', 'IP address of remote tunnel endpoint (ex: 209.165.122.2)', [], true)
          ]),
          kw('mode', 'Tunnel encapsulation method', [
            kw('gre', 'Generic route encapsulation protocol', [
              kw('ip', 'Over IPv4', [], true)
            ])
          ])
        ]),
        kw('crypto', 'Encryption module', [
          kw('map', 'Assign a crypto map to the interface', [
            param('WORD', 'Crypto map name (ex: VPN-MAP)', [], true)
          ])
        ]),
        kw('do', 'To run exec commands in config mode', [
          kw('show', 'Show running system information', SHOW_TREE),
          kw('write', 'Save running configuration', [], true)
        ]),
        kw('exit', 'Exit from interface configuration mode', [], true),
        kw('end', 'Exit to Privileged EXEC mode', [], true)
      ];
    }

    // Mode GLOBAL CONFIG (Switch(config)#)
    return [
      kw('hostname', 'Set system\'s network name', [
        param('WORD', 'This system\'s network name (ex: R1, SW1)', [], true)
      ]),
      kw('no', 'Negate a command or set its defaults', [
        kw('ip', 'Global IP configuration subcommands', [
          kw('domain-lookup', 'Enable IP Domain Name System hostname translation', [], true)
        ])
      ]),
      kw('enable', 'Modify enable password parameters', [
        kw('secret', 'Assign the privileged level secret', [
          param('WORD', 'The UNENCRYPTED (cleartext) \'enable\' secret', [], true)
        ])
      ]),
      kw('service', 'Modify use of network based services', [
        kw('password-encryption', 'Encrypt system passwords', [], true),
        kw('timestamps', 'Timestamp debug/log messages', [
          kw('log', 'Timestamp log messages', [
            kw('datetime', 'Timestamp with date and time', [
              kw('msec', 'Include milliseconds in timestamp', [], true)
            ], true)
          ])
        ])
      ]),
      kw('banner', 'Define a login banner', [
        kw('motd', 'Set Message of the Day banner', [
          param('#MESSAGE#', 'c banner-text c, where \'c\' is a delimiting character', [], true)
        ])
      ]),
      kw('username', 'Establish User Name Authentication', [
        param('WORD', 'User name (ex: Admin1, admin)', [
          kw('secret', 'Specify the secret for the user', [
            param('WORD', 'The UNENCRYPTED user secret', [], true)
          ])
        ])
      ]),
      kw('aaa', 'Authentication, Authorization and Accounting', [
        kw('new-model', 'Enable NEW access control commands and functions', [], true),
        kw('authentication', 'Authentication configurations parameters', [
          kw('login', 'Set authentication lists for logins', [
            kw('default', 'The default authentication list', [
              kw('local', 'Use local username authentication', [], true)
            ]),
            param('WORD', 'Named authentication list (ex: SSH-LOGIN)', [
              kw('local', 'Use local username authentication', [], true)
            ])
          ])
        ])
      ]),
      kw('crypto', 'Encryption module', [
        kw('key', 'Long term key operations', [
          kw('generate', 'Generate new keys', [
            kw('rsa', 'Generate RSA keys', [
              kw('general-keys', 'Generate a general purpose RSA key pair', [
                kw('modulus', 'Provide number of modulus bits on the command line', [
                  param('<512-4096>', 'Size of key modulus (ex: 2048)', [], true)
                ])
              ], true)
            ], true)
          ])
        ]),
        kw('isakmp', 'Modify ISAKMP (IKE Phase 1) parameters', [
          kw('policy', 'Set policy for an ISAKMP protection suite', [
            param('<1-10000>', 'Priority of protection suite (ex: 10)', [], true)
          ]),
          kw('key', 'Set pre-shared key for remote peer', [
            param('WORD', 'Pre-shared key (ex: vpnpa55)', [
              kw('address', 'Specify peer by IPv4 address', [
                param('A.B.C.D', 'Peer IPv4 address (ex: 10.2.2.2, 10.1.1.2)', [], true)
              ])
            ])
          ])
        ]),
        kw('ipsec', 'Configure IPsec (IKE Phase 2) policy', [
          kw('transform-set', 'Define transform and settings', [
            param('WORD', 'Transform-set name (ex: VPN-SET)', [
              kw('esp-aes', 'ESP with AES encryption', [
                kw('esp-sha-hmac', 'ESP with SHA-1 HMAC authentication', [], true)
              ])
            ])
          ])
        ]),
        kw('map', 'Enter crypto map configuration', [
          param('WORD', 'Crypto map tag (ex: VPN-MAP)', [
            param('<1-65535>', 'Sequence to insert into crypto map entry (ex: 10)', [
              kw('ipsec-isakmp', 'IKE will be used to set up the IPsec SAs', [], true)
            ])
          ])
        ])
      ]),
      kw('interface', 'Select an interface to configure', buildInterfaceNamesBranch(state)),
      kw('vlan', 'Vlan commands', [
        param('<1-4094>', 'ISL VLAN index (ex: 10, 20)', [], true)
      ]),
      kw('spanning-tree', 'Spanning Tree Subsystem', [
        kw('mode', 'Spanning tree operating mode', [
          kw('rapid-pvst', 'Per-Vlan rapid spanning tree mode (802.1w)', [], true),
          kw('pvst', 'Per-Vlan spanning tree mode', [], true),
          kw('mst', 'Multiple spanning tree mode (802.1s)', [], true)
        ]),
        kw('vlan', 'VLAN Switch Spanning Tree', [
          param('VLAN-LIST', 'VLAN range (ex: 10)', [
            kw('root', 'Configure switch as root', [
              kw('primary', 'Configure this switch as primary root for this spanning tree', [], true),
              kw('secondary', 'Configure switch as secondary root', [], true)
            ])
          ])
        ])
      ]),
      kw('ip', 'Global IP configuration subcommands', [
        kw('domain-name', 'Define the default domain name', [
          param('WORD', 'Default domain name (ex: ccnp.com, cisco.com)', [], true)
        ]),
        kw('default-gateway', 'Specify default gateway (if not routing IP)', [
          param('A.B.C.D', 'IP address of default gateway (ex: 192.168.1.1)', [], true)
        ]),
        kw('routing', 'Enable IP routing on Layer 3 switch', [], true),
        kw('route', 'Establish static routes', [
          param('A.B.C.D', 'Destination prefix (ex: 192.168.2.0, 0.0.0.0)', [
            param('A.B.C.D', 'Destination prefix mask (ex: 255.255.255.0, 0.0.0.0)', [
              param('A.B.C.D', 'Forwarding router\'s address (ex: 10.10.10.2)', [], true)
            ])
          ])
        ]),
        kw('dhcp', 'Configure DHCP server and relay parameters', [
          kw('excluded-address', 'Prevent DHCP from assigning certain addresses', [
            param('A.B.C.D', 'Low IP address (ex: 192.168.10.1)', [
              param('A.B.C.D', 'High IP address (ex: 192.168.10.10)', [], true)
            ], true)
          ]),
          kw('pool', 'Configure DHCP address pools', [
            param('WORD', 'Pool name (ex: LAN)', [], true)
          ]),
          kw('snooping', 'DHCP Snooping', [
            kw('vlan', 'DHCP Snooping vlan', [
              param('VLAN-LIST', 'DHCP Snooping vlan numbers (ex: 10,20)', [], true)
            ])
          ], true)
        ]),
        kw('arp', 'Global ARP configuration subcommands', [
          kw('inspection', 'Arp Inspection configuration', [
            kw('vlan', 'Enable Arp Inspection on vlans', [
              param('VLAN-LIST', 'VLAN list (ex: 10,20)', [], true)
            ])
          ])
        ]),
        kw('access-list', 'Named access-list', [
          kw('extended', 'Extended Access List', [
            param('WORD', 'Access-list name (ex: FILTRE_WAN)', [], true)
          ]),
          kw('standard', 'Standard Access List', [
            param('WORD', 'Access-list name', [], true)
          ])
        ]),
        kw('nat', 'NAT configuration commands', [
          kw('inside', 'Inside address translation', [
            kw('source', 'Source address translation', [
              kw('list', 'Specify access list describing local addresses', [
                param('<1-199>', 'Access list number for local addresses (ex: 1)', [
                  kw('interface', 'Specify interface for global address', [
                    param('INTERFACE', 'External WAN interface (ex: s0/1/0)', [
                      kw('overload', 'Overload an address translation (PAT)', [], true)
                    ])
                  ])
                ])
              ]),
              kw('static', 'Specify static local->global mapping', [
                param('A.B.C.D', 'Inside local IP address (ex: 192.168.1.3)', [
                  param('A.B.C.D', 'Inside global IP address (ex: 209.165.200.230)', [], true)
                ])
              ])
            ])
          ])
        ]),
        kw('vrf', 'Configure an IP VPN Routing/Forwarding instance', [
          param('WORD', 'VPN Routing/Forwarding instance name (ex: CLIENT_A)', [], true)
        ]),
        kw('ssh', 'Configure ssh options', [
          kw('version', 'Specify protocol version to be supported', [
            kw('2', 'Protocol version 2 only', [], true)
          ]),
          kw('time-out', 'Specify SSH time-out interval', [
            param('<1-120>', 'Time-out interval in seconds (ex: 60)', [], true)
          ]),
          kw('authentication-retries', 'Specify number of authentication retries', [
            param('<0-5>', 'Number of retries (ex: 3)', [], true)
          ])
        ])
      ]),
      kw('access-list', 'Add an access list entry', [
        param('<1-99>', 'IP standard access list (ex: 1, 10)', [
          kw('permit', 'Specify packets to forward', [
            kw('host', 'A single host address', [
              param('A.B.C.D', 'Host address', [], true)
            ]),
            param('A.B.C.D', 'Address to match (ex: 192.168.1.0)', [
              param('A.B.C.D', 'Wildcard bits (ex: 0.0.0.255)', [], true)
            ])
          ])
        ]),
        param('<100-199>', 'IP extended access list (ex: 110)', [
          kw('permit', 'Specify packets to forward', [
            kw('ip', 'Any Internet Protocol', [
              param('A.B.C.D', 'Source address (ex: 192.168.1.0)', [
                param('A.B.C.D', 'Source wildcard (ex: 0.0.0.255)', [
                  param('A.B.C.D', 'Destination address (ex: 192.168.3.0)', [
                    param('A.B.C.D', 'Destination wildcard (ex: 0.0.0.255)', [], true)
                  ])
                ])
              ])
            ])
          ])
        ])
      ]),
      kw('router', 'Enable a routing process', [
        kw('ospf', 'Open Shortest Path First (OSPF)', [
          param('<1-65535>', 'Process ID (ex: 1)', [], true)
        ]),
        kw('eigrp', 'Enhanced Interior Gateway Routing Protocol (EIGRP)', [
          param('<1-65535>', 'Autonomous System ID (ex: 100)', [], true)
        ]),
        kw('bgp', 'Border Gateway Protocol (BGP)', [
          param('<1-65535>', 'Autonomous System number (ex: 65001, 65002)', [], true)
        ])
      ]),
      kw('line', 'Configure a terminal line', [
        kw('console', 'Primary terminal line', [
          kw('0', 'First line number', [], true)
        ]),
        kw('vty', 'Virtual terminal', [
          kw('0', 'First line number', [
            kw('4', 'Last line number (Router)', [], true),
            kw('15', 'Last line number (Switch)', [], true)
          ])
        ])
      ]),
      kw('ntp', 'Configure NTP', [
        kw('server', 'Configure NTP server', [
          param('A.B.C.D', 'IP address of peer (ex: 10.1.1.100)', [], true)
        ])
      ]),
      kw('logging', 'Modify message logging facilities', [
        kw('host', 'Set syslog server IP address', [
          param('A.B.C.D', 'IP address of the syslog server (ex: 10.1.1.200)', [], true)
        ]),
        kw('trap', 'Set syslog server logging level', [
          kw('emergencies', 'System is unusable (severity=0)', [], true),
          kw('alerts', 'Immediate action needed (severity=1)', [], true),
          kw('critical', 'Critical conditions (severity=2)', [], true),
          kw('errors', 'Error conditions (severity=3)', [], true),
          kw('warnings', 'Warning conditions (severity=4)', [], true),
          kw('notifications', 'Normal but significant conditions (severity=5)', [], true),
          kw('informational', 'Informational messages (severity=6)', [], true),
          kw('debugging', 'Debugging messages (severity=7)', [], true)
        ])
      ]),
      kw('snmp-server', 'Modify SNMP engine parameters', [
        kw('group', 'Define a User Security Model group', [
          param('WORD', 'Name of the group (ex: ADMIN)', [
            kw('v3', 'group using the User Security Model (SNMPv3)', [
              kw('priv', 'group using authPriv Security Level', [], true),
              kw('auth', 'group using authNoPriv Security Level', [], true),
              kw('noauth', 'group using noAuthNoPriv Security Level', [], true)
            ])
          ])
        ]),
        kw('user', 'Define a user who can access the SNMP engine', [
          param('WORD', 'Name of the user (ex: USER1)', [
            param('WORD', 'Name of the group (ex: ADMIN)', [
              kw('v3', 'user using SNMPv3', [
                kw('auth', 'authentication parameters for the user', [
                  kw('sha', 'Use HMAC SHA algorithm for authentication', [
                    param('WORD', 'Authentication password', [
                      kw('priv', 'encryption parameters for the user', [
                        kw('aes', 'Use AES algorithm for encryption', [
                          kw('128', 'Use 128 bit AES algorithm', [
                            param('WORD', 'Privacy password', [], true)
                          ])
                        ])
                      ])
                    ])
                  ])
                ])
              ])
            ])
          ])
        ])
      ]),
      kw('security', 'Infra Security', [
        kw('password', 'Password security settings', [
          kw('min-length', 'Minimum length for all user/enable passwords', [
            param('<1-16>', 'Minimum length (ex: 10)', [], true)
          ])
        ])
      ]),
      kw('login', 'Enable secure login checking', [
        kw('block-for', 'Set quiet-mode active time period', [
          param('<1-65535>', 'Number of seconds to block logins (ex: 180)', [
            kw('attempts', 'Set maximum number of fail attempts', [
              param('<1-65535>', 'Number of attempts (ex: 4)', [
                kw('within', 'Set time period for watch-mode', [
                  param('<1-65535>', 'Watch period in seconds (ex: 120)', [], true)
                ])
              ])
            ])
          ])
        ]),
        kw('delay', 'Set delay between successive fail login', [
          param('<1-10>', 'Delay in seconds (ex: 2)', [], true)
        ])
      ]),
      kw('do', 'To run exec commands in config mode', [
        kw('show', 'Show running system information', SHOW_TREE),
        kw('write', 'Save running configuration', [], true)
      ]),
      kw('exit', 'Exit from configure mode', [], true),
      kw('end', 'Exit to Privileged EXEC mode', [], true)
    ];
  }

  // Descend dans l'arbre syntaxique selon les mots déjà validés (avant le mot en cours)
  function resolveTreeNodes(state, completedTokens) {
    let currentNodes = getCommandTreeForMode(state);
    let allowCr = false;

    for (const rawTok of completedTokens) {
      const tokLower = rawTok.toLowerCase();
      // 1. Chercher une correspondance exacte ou par préfixe unique sur un mot-clé
      const exactKw = currentNodes.find(n => !n.isParam && n.token.toLowerCase() === tokLower);
      const prefixKws = currentNodes.filter(n => !n.isParam && n.token.toLowerCase().startsWith(tokLower));
      let matchedNode = exactKw || (prefixKws.length === 1 ? prefixKws[0] : null);

      // 2. Sinon, chercher un paramètre variable (isParam: true)
      if (!matchedNode) {
        matchedNode = currentNodes.find(n => n.isParam);
      }

      if (!matchedNode) {
        return { nodes: [], allowCr: false, unrecognized: true };
      }

      allowCr = Boolean(matchedNode.cr);
      currentNodes = matchedNode.children || [];
    }

    return { nodes: currentNodes, allowCr, unrecognized: false };
  }

  // Génère la sortie d'aide contextuelle Cisco IOS lorsque l'utilisateur tape "?"
  function getContextualHelp(state, currentVal) {
    if (state.awaitingRsaModulus) {
      return '  <360-4096>  Choose the size of the key modulus (e.g. 2048)';
    }

    const hasTrailingSpace = /\s$/.test(currentVal);
    const trimmed = currentVal.trim();
    const parts = trimmed ? trimmed.split(/\s+/) : [];

    // Cas 1 : ligne vide ou terminée par un espace -> lister tous les arguments suivants possibles
    if (parts.length === 0 || hasTrailingSpace) {
      const { nodes, allowCr, unrecognized } = resolveTreeNodes(state, parts);
      if (unrecognized || (nodes.length === 0 && !allowCr)) {
        return '% Unrecognized command';
      }
      const lines = nodes.map(n => `  ${n.token.padEnd(22)} ${n.desc}`);
      if (allowCr) {
        lines.push(`  ${'<cr>'.padEnd(22)} <cr>`);
      }
      return lines.join('\n');
    }

    // Cas 2 : l'utilisateur tape "?" collé à la fin d'un mot (ex: "sw?" ou "show ip ?")
    const completed = parts.slice(0, -1);
    const partial = parts[parts.length - 1].toLowerCase();
    const { nodes, unrecognized } = resolveTreeNodes(state, completed);
    if (unrecognized) return '% Unrecognized command';

    const matches = nodes.filter(n => !n.isParam && n.token.toLowerCase().startsWith(partial));
    if (matches.length === 0) {
      const paramMatches = nodes.filter(n => n.isParam);
      if (paramMatches.length > 0) {
        return paramMatches.map(n => `  ${n.token.padEnd(22)} ${n.desc}`).join('\n');
      }
      return '% Unrecognized command';
    }
    return matches.map(n => `  ${n.token.padEnd(22)} ${n.desc}`).join('\n');
  }

  // Calcule le plus long préfixe commun entre plusieurs mots-clés
  function getCommonPrefix(words) {
    if (!words.length) return '';
    let prefix = words[0];
    for (let i = 1; i < words.length; i++) {
      while (words[i].toLowerCase().indexOf(prefix.toLowerCase()) !== 0) {
        prefix = prefix.slice(0, -1);
        if (!prefix) return '';
      }
    }
    return prefix;
  }

  // Autocomplétion de la touche Tab (mot par mot, sensible au mode IOS actuel)
  function autocompleteIosInput(state, currentVal) {
    if (!currentVal || /\s$/.test(currentVal) || state.awaitingRsaModulus) {
      return { value: currentVal, output: null };
    }

    const parts = currentVal.trim().split(/\s+/);
    const completed = parts.slice(0, -1);
    const partial = parts[parts.length - 1];
    const partialLower = partial.toLowerCase();

    const { nodes, unrecognized } = resolveTreeNodes(state, completed);
    if (unrecognized || !nodes.length) {
      return { value: currentVal, output: null };
    }

    const kwMatches = nodes.filter(n => !n.isParam && n.token.toLowerCase().startsWith(partialLower));

    if (kwMatches.length === 0) {
      return { value: currentVal, output: null };
    }

    // Aussi étendre les mots précédents qui avaient été abrégés (ex: "sh ip int" + Tab -> "show ip interface ")
    const expandedCompleted = [];
    let walkNodes = getCommandTreeForMode(state);
    for (const rawTok of completed) {
      const tLow = rawTok.toLowerCase();
      const exact = walkNodes.find(n => !n.isParam && n.token.toLowerCase() === tLow);
      const pfx = walkNodes.filter(n => !n.isParam && n.token.toLowerCase().startsWith(tLow));
      const found = exact || (pfx.length === 1 ? pfx[0] : null);
      if (found) {
        expandedCompleted.push(found.token);
        walkNodes = found.children || [];
      } else {
        const paramNode = walkNodes.find(n => n.isParam);
        expandedCompleted.push(rawTok);
        walkNodes = paramNode ? paramNode.children || [] : [];
      }
    }

    const prefixStr = expandedCompleted.length ? expandedCompleted.join(' ') + ' ' : '';

    if (kwMatches.length === 1) {
      return {
        value: `${prefixStr}${kwMatches[0].token} `,
        output: null
      };
    }

    // Plusieurs possibilités : compléter jusqu'au préfixe commun et afficher les choix dans la console
    const common = getCommonPrefix(kwMatches.map(m => m.token));
    const optionsLine = kwMatches.map(m => m.token).join('  ');
    return {
      value: `${prefixStr}${common || partial}`,
      output: optionsLine
    };
  }

  window.__IOS_SIMULATOR__ = {
    CLI_CHEATSHEET,
    TP_CATALOG,
    loadTpProgress,
    saveTpCompleted,
    createNetworkState,
    getLinkVisualState,
    getPromptString,
    processDeviceCommand,
    getContextualHelp,
    autocompleteIosInput
  };
})();
