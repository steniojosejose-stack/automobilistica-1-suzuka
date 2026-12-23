/**
 * SUZUKA INTERNATIONAL RACING COURSE — AUTOMOBILISTICA 1
 * Carregador Modular Nativo (Three.js / WebGPU / WebGL2)
 *
 * Preserva 100% da física, renderização, materiais PBR e sistema de colisão existentes do Automobilística 1:
 *  - Origem compartilhada (0, 0, 0) em todas as 11 partes .glb
 *  - Escala métrica exata (1 unidade = 1 metro), eixo glTF 2.0 right-handed Y-up (+X Leste, +Y Altitude, -Z Norte)
 *  - Extensão oficial: 5.807,18 m | 17/18 curvas | Configuração real em oito (Crossover com 7,61 m de separação)
 *  - Separação automática de colisões (`Collision_Drivable` e `Collision_Walls`) sem alterar a física dos veículos
 */
export const SUZUKA_PARTS = [
  'suzuka_p01_pista_asfalto_4k.glb',
  'suzuka_p02_zebras_escapes_barreiras.glb',
  'suzuka_p03_boxes_pontes_ferris.glb',
  'suzuka_p04_arquibancadas_torcida_luzes.glb',
  'suzuka_p05_terreno_satelite_q1_nw.glb',
  'suzuka_p06_terreno_satelite_q2_ne.glb',
  'suzuka_p07_terreno_satelite_q3_sw.glb',
  'suzuka_p08_terreno_satelite_q4_se.glb',
  'suzuka_p09_horizonte_suzuka_lagos.glb',
  'suzuka_p10_cidade_suzuka_osm_3d.glb',
  'suzuka_p11_floresta_japonesa_flora_3d.glb',
];

/**
 * Carrega todas as 11 partes modulares de Suzuka na cena existente do Automobilística 1.
 *
 * @param {object} options
 * @param {object} options.scene - Cena Three.js / WebGPU existente
 * @param {object} options.gltfLoader - Instância GLTFLoader existente da engine
 * @param {string} [options.basePath='./suzuka/'] - Caminho base (local ou GitHub Raw URL)
 * @param {function} [options.onCollisionMesh] - Callback (mesh, 'drivable'|'wall') para registrar no motor de física existente
 * @param {function} [options.onProgress] - Callback (loadedCount, totalCount, fileName)
 */
export async function loadSuzukaCircuit({
  scene,
  gltfLoader,
  basePath = './',
  onCollisionMesh = null,
  onProgress = null,
}) {
  const prefix = basePath.endsWith('/') ? basePath : `${basePath}/`;
  const loadedRoots = [];
  const collisions = { drivable: [], walls: [] };

  for (let i = 0; i < SUZUKA_PARTS.length; i++) {
    const file = SUZUKA_PARTS[i];
    const gltf = await gltfLoader.loadAsync(prefix + file);
    gltf.scene.name = `Suzuka_Part_${String(i + 1).padStart(2, '0')}`;

    gltf.scene.traverse((obj) => {
      if (!obj.isMesh) return;
      if (obj.name === 'Collision_Drivable' || obj.name.startsWith('Collision_Drivable')) {
        obj.visible = false;
        collisions.drivable.push(obj);
        if (onCollisionMesh) onCollisionMesh(obj, 'drivable');
        return;
      }
      if (obj.name === 'Collision_Walls' || obj.name.startsWith('Collision_Walls')) {
        obj.visible = false;
        collisions.walls.push(obj);
        if (onCollisionMesh) onCollisionMesh(obj, 'wall');
        return;
      }
      obj.castShadow = true;
      obj.receiveShadow = true;
    });

    scene.add(gltf.scene);
    loadedRoots.push(gltf.scene);
    if (onProgress) onProgress(i + 1, SUZUKA_PARTS.length, file);
  }

  return { roots: loadedRoots, collisions };
}
