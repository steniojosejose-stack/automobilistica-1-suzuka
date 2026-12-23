# 🇯🇵 Suzuka International Racing Course — Edição Ultra-HD AAA (11 Partes Modulares • ~980 MB)

Reconstrução ultra-realista do circuito real de **Suzuka International Racing Course (Mie, Japão)** para o jogo **Automobilística 1**, desenvolvida a partir dos **dados geográficos reais (OpenStreetMap Relation `#284570`)**, **relevo real 3D (AWS Terrarium DEM)**, **imagens de satélite Esri Zoom-18 em 8K**, **texturas PBR 4K CC0 (Poly Haven)** e validação quadro a quadro com os **3 vídeos onboard oficiais de F1** e **10 referências aéreas/fotográficas**, com validação e arquivo nativo no **Blender 4.0.2**.

> **Compatibilidade 100% Nativa com Automobilística 1:** Todas as **11 partes `.glb`** compartilham exatamente a **mesma origem `(0, 0, 0)`**, escala métrica (`1 unidade = 1 metro`) e eixo **glTF 2.0 right-handed Y-up** (`+X` Leste, `+Y` Altitude, `-Z` Norte), sem extensões proprietárias e com nós dedicados de colisão (`Collision_Drivable` e `Collision_Walls`) que preservam integralmente a física existente dos veículos.

---

## 📏 Especificações Geométricas Reais Auditadas

| Especificação | Circuito Real (FIA) | Modelo Entregue |
| :--- | ---: | ---: |
| **Extensão Total do Traçado** | `5.807,00 m` | **`5.807,18 m`** (`+0,18 m` / 99,997% de precisão) |
| **Configuração em Oito (Figure-8)** | Overpass sobre Underpass | **Exata em `(-216,8 m, -51,7 m)` — vão vertical de `7,61 m`** (`Y_low = 27,99 m`, `Y_high = 35,59 m`) |
| **Desnível Vertical (DEM Real)** | `~40,4 m` | **`43,69 m`** (mín. Curva 1–2 → máx. Dunlop/Hairpin/Spoon) |
| **Larguras Reais do Asfalto** | `10 m` a `15 m` | **`15 m`** Reta Principal • **`14 m`** T1–T2/Spoon/West • **`13 m`** Hairpin/Ponte/130R/T18 • **`12 m`** 200R • **`11 m`** S-Curves/Dunlop/Degner/Casio • **`8 m`** Pit Lane |
| **Curvas Modeladas Individualmente** | 17/18 curvas oficiais | **First Corner (T1–T2)**, **S Curves (T3–T5)**, **Reverse Bank (T6 com `-3,4°` off-camber)**, **Dunlop (T7)**, **Degner 1 & 2 (T8–T9)**, **T10**, **Hairpin (T11)**, **200R (T12)**, **Spoon (T13–T14)**, **130R (T15)**, **Casio Triangle (T16–T17)** e **Final Curve (T18)** |
| **Geometria 3D Total** | — | **`2,735,593` triângulos** (`1,789,805` vértices) |
| **Peso Total no GitHub (`automobilistica-1-suzuka`)** | Alvo: `~980 MB` | **`983.98 MB`** (`938.39 MiB`) — todos os arquivos `< 95 MB` |

---

## 📦 Estrutura Modular (11 Partes `.glb` `< 95 MB` + Blender 4.0.2 + Prints Cycles)

| Parte | Arquivo | Conteúdo Detalhado | Triângulos | Tamanho |
| :---: | :--- | :--- | ---: | ---: |
| **01** | `suzuka_p01_pista_asfalto_4k.glb` | Pista F1 5.807,18 m em oito (larguras reais 11–15 m, desnível 43,69 m, cambagem -3,4° Reverse Bank), Pit Lane OSM 8 m + apron de boxes, Grid FIA numerado 1–20, Faixa Quadriculada, circuitos auxiliares, Asfalto 4K PBR e `Collision_Drivable` | 126,050 | **88.14 MB** (84.06 MiB) |
| **02** | `suzuka_p02_zebras_escapes_barreiras.glb` | Zebras 3D vermelho/branco FIA (todas as 17/18 curvas), Astroturf verde-esmeralda, caixas de brita 3D, escapes verdes FIA, muros com placas setoriais de Suzuka, guard-rails Armco duplos, barreiras de pneus 3D, alambrados FIA, placas 150/100/50 m e `Collision_Walls` | 179,188 | **94.44 MB** (90.06 MiB) |
| **03** | `suzuka_p03_boxes_pontes_ferris.glb` | Pit Building oficial (3 andares, 24 garagens iluminadas, tendas VIP, Torre de Controle, 10 consoles de telemetria), Ponte Crossover em oito (7,61 m de vão vertical), Pórtico FIA 20 LEDs, passarelas, pórticos West/Casio e Roda-Gigante de 52 m (`Circuit Wheel`) | 6,072 | **89.57 MB** (85.42 MiB) |
| **04** | `suzuka_p04_arquibancadas_torcida_luzes.glb` | Todas as 29 arquibancadas reais do OSM (Arquibancada Principal V1/V2/VIP com teto em treliça diagonal branca, A1/B1/B2, C/D1–D5, E, G, L–P, Q2), torcida 3D, 135 postes de luz/câmera, 16 torres de refletores, 12 telões LED, 20 postos de fiscais e placas DUNLOP/HONDA | 79,252 | **91.46 MB** (87.23 MiB) |
| **05** | `suzuka_p05_terreno_satelite_q1_nw.glb` | Terreno DEM 480×480 (458.882 tris) + Satélite Esri Zoom-18 4K PBR (Albedo, Normal, MR) — Quadrante NW (Spoon, 200R, Hairpin, Crossover escavado, 130R) | 458,882 | **81.05 MB** (77.30 MiB) |
| **06** | `suzuka_p06_terreno_satelite_q2_ne.glb` | Terreno DEM 480×480 (458.882 tris) + Satélite Esri Zoom-18 4K PBR — Quadrante NE (Casio Triangle, Reta Principal Norte, Boxes, Roda-Gigante e Motopia) | 458,882 | **86.02 MB** (82.03 MiB) |
| **07** | `suzuka_p07_terreno_satelite_q3_sw.glb` | Terreno DEM 480×480 (458.882 tris) + Satélite Esri Zoom-18 4K PBR — Quadrante SW (Degner 1 & 2, Kartódromo Sul, colinas florestadas e arrozais) | 458,882 | **79.25 MB** (75.58 MiB) |
| **08** | `suzuka_p08_terreno_satelite_q4_se.glb` | Terreno DEM 480×480 (458.882 tris) + Satélite Esri Zoom-18 4K PBR — Quadrante SE (Curvas 1–2, bacia da Lagoa Yamada, S-Curves, Reverse Bank, Dunlop e Honda Logistics) | 458,882 | **82.69 MB** (78.86 MiB) |
| **09** | `suzuka_p09_horizonte_suzuka_lagos.glb` | Horizonte DEM 8,0 × 8,0 km (Satélite Esri Zoom-15 4K PBR, montanhas de Suzuka e região de Mie) + 13 lagos/reservatórios reais OSM PBR (incluindo Lagoa Yamada encaixada em bacia) | 366,365 | **83.56 MB** (79.69 MiB) |
| **10** | `suzuka_p10_cidade_suzuka_osm_3d.glb` | 288 edificações reais do OpenStreetMap (Honda Logistics telhado azul, Suzuka Circuit Park/Motopia, prédios e residências japonesas com telhado cerâmico Kawara 4K PBR) | 8,538 | **84.69 MB** (80.76 MiB) |
| **11** | `suzuka_p11_floresta_japonesa_flora_3d.glb` | 2.600 árvores japonesas 3D (cedros Sugi e folhosas guiados por máscara de satélite) + 1.600 arbustos de encosta + gramados aparados 4K PBR nas S-Curves/Reverse Bank | 134,600 | **94.73 MB** (90.34 MiB) |
| **Fonte** | `suzuka_f1_blender.blend` | Cena nativa do **Blender 4.0.2** organizada em coleções, iluminação solar Nishita Sky GI e câmeras | — | **17.11 MB** |
| **Loader** | `suzuka_loader.js` | Carregador modular Three.js / WebGPU com integração automática de `Collision_Drivable` e `Collision_Walls` | — | 2 KB |
| **Prints** | `prints/01..08_*.png` | 8 inspeções visuais renderizadas em **Blender 4.0.2 Cycles (1280×720, AgX + OIDN)** | — | **11.25 MB** |

---

## 🖼️ Galeria de Inspeção Visual (Blender 4.0.2 Cycles GI)

| Visão Aérea Completa (Formato em Oito — 5.807 m) | Reta Principal, Grid FIA 1–20, Boxes e Arquibancada V2 |
| :---: | :---: |
| ![Visão Aérea](prints/01_suzuka_aerial_figure8_overview.png) | ![Reta Principal](prints/02_main_straight_pit_grandstand.png) |

| First Corner (Curvas 1–2) & Arquibancadas A1/B1/B2 | S-Curves, Reverse Bank, Lagoa Yamada & Dunlop |
| :---: | :---: |
| ![First Corner](prints/03_first_corner_turn1_turn2.png) | ![S-Curves](prints/04_s_curves_reverse_bank_dunlop.png) |

| Passagem sob a Ponte Crossover (Saída de Degner 2) | Spoon Curve & Entorno de Suzuka (Zoom-18 8K) |
| :---: | :---: |
| ![Crossover Underpass](prints/05_degner_and_crossover_underpass.png) | ![Spoon Curve](prints/06_hairpin_200r_spoon.png) |

| Backstretch sobre a Ponte Crossover → 130R | Casio Triangle (Chicane) & Roda-Gigante de 52 m |
| :---: | :---: |
| ![Crossover Overpass](prints/07_backstretch_overpass_130r.png) | ![Casio Triangle](prints/08_casio_triangle_ferris_wheel.png) |

---

## 🎮 Integração Direta no Automobilística 1 (Three.js / WebGPU / Unity / Godot / Unreal)

Utilize [`suzuka_loader.js`](suzuka_loader.js) para carregar as 11 partes diretamente na cena existente do **Automobilística 1** sem alterar renderização, shaders ou física:

```javascript
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { loadSuzukaCircuit } from './suzuka_loader.js';

const { roots, collisions } = await loadSuzukaCircuit({
  scene,
  gltfLoader: new GLTFLoader(),
  basePath: './',
  onCollisionMesh: (mesh, kind) => {
    // Conecte diretamente ao motor de colisão existente (kind: 'drivable' ou 'wall')
  },
});
```

Para verificação criptográfica dos downloads, consulte [`PARTES_SHA256.txt`](PARTES_SHA256.txt) e [`suzuka_manifest.json`](suzuka_manifest.json). Créditos completos e licenças em [`CREDITOS_SUZUKA.txt`](CREDITOS_SUZUKA.txt).
