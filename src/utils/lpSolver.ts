export interface ProductConfig {
  name: string;
  profit: number;
  wood: number;
  labor: number;
  machine: number;
}

export interface Resources {
  wood: number;
  labor: number;
  machine: number;
}

export interface OptimizationResult {
  quantities: { chair: number; table: number; cupboard: number };
  totalProfit: number;
  resourceUsage: {
    wood: { used: number; available: number; utilization: number };
    labor: { used: number; available: number; utilization: number };
    machine: { used: number; available: number; utilization: number };
  };
  bindingConstraints: string[];
  slackVariables: { wood: number; labor: number; machine: number };
  isOptimal: boolean;
}

export function optimize(chair: ProductConfig, table: ProductConfig, cupboard: ProductConfig, resources: Resources): OptimizationResult {
  let bestProfit = -1;
  let bestX = 0, bestY = 0, bestZ = 0;
  
  const maxX = Math.min(
    Math.floor(resources.wood / chair.wood),
    Math.floor(resources.labor / chair.labor),
    Math.floor(resources.machine / chair.machine)
  );
  
  for (let x = 0; x <= maxX; x++) {
    const remWoodAfterX = resources.wood - x * chair.wood;
    const remLaborAfterX = resources.labor - x * chair.labor;
    const remMachineAfterX = resources.machine - x * chair.machine;
    
    const maxY = Math.min(
      Math.floor(remWoodAfterX / table.wood),
      Math.floor(remLaborAfterX / table.labor),
      Math.floor(remMachineAfterX / table.machine)
    );
    
    for (let y = 0; y <= maxY; y++) {
      const remWood = remWoodAfterX - y * table.wood;
      const remLabor = remLaborAfterX - y * table.labor;
      const remMachine = remMachineAfterX - y * table.machine;
      
      const maxZ = Math.min(
        Math.floor(remWood / cupboard.wood),
        Math.floor(remLabor / cupboard.labor),
        Math.floor(remMachine / cupboard.machine)
      );
      
      const z = maxZ;
      const profit = x * chair.profit + y * table.profit + z * cupboard.profit;
      
      if (profit > bestProfit) {
        bestProfit = profit;
        bestX = x; bestY = y; bestZ = z;
      }
    }
  }
  
  // Calculate resource usage
  const woodUsed = bestX * chair.wood + bestY * table.wood + bestZ * cupboard.wood;
  const laborUsed = bestX * chair.labor + bestY * table.labor + bestZ * cupboard.labor;
  const machineUsed = bestX * chair.machine + bestY * table.machine + bestZ * cupboard.machine;
  
  const bindingConstraints = [];
  if (woodUsed === resources.wood) bindingConstraints.push('Wood');
  if (laborUsed === resources.labor) bindingConstraints.push('Labor');
  if (machineUsed === resources.machine) bindingConstraints.push('Machine');
  
  return {
    quantities: { chair: bestX, table: bestY, cupboard: bestZ },
    totalProfit: bestProfit,
    resourceUsage: {
      wood: { used: woodUsed, available: resources.wood, utilization: (woodUsed / resources.wood) * 100 },
      labor: { used: laborUsed, available: resources.labor, utilization: (laborUsed / resources.labor) * 100 },
      machine: { used: machineUsed, available: resources.machine, utilization: (machineUsed / resources.machine) * 100 }
    },
    bindingConstraints,
    slackVariables: { wood: resources.wood - woodUsed, labor: resources.labor - laborUsed, machine: resources.machine - machineUsed },
    isOptimal: true
  };
}
