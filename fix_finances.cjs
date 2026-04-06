const fs = require('fs');

const fileContent = fs.readFileSync('src/data/crops.ts', 'utf-8');

const match = fileContent.match(/export const crops: Crop\[\] = (\[[\s\S]*?\]);/);
if (match) {
  let cropsArray = eval(match[1]);
  
  cropsArray = cropsArray.map(crop => {
    let newBudget = 15000;
    let newProfit = 12000;
    
    const name = crop.name.toLowerCase();
    
    if (name.includes('sugarcane') || name.includes('cotton') || name.includes('tobacco') || name.includes('coffee') || name.includes('tea')) {
      newBudget = Math.floor(Math.random() * 20000) + 40000; // 40k - 60k
      newProfit = Math.floor(Math.random() * 30000) + 50000; // 50k - 80k
    } else if (name.includes('tomato') || name.includes('potato') || name.includes('onion') || name.includes('garlic') || name.includes('carrot') || name.includes('cabbage') || name.includes('broccoli') || name.includes('pepper') || name.includes('chili')) {
      newBudget = Math.floor(Math.random() * 15000) + 25000; // 25k - 40k
      newProfit = Math.floor(Math.random() * 30000) + 30000; // 30k - 60k
    } else if (name.includes('spinach') || name.includes('lettuce') || name.includes('coriander') || name.includes('mint')) {
      newBudget = Math.floor(Math.random() * 5000) + 8000; // 8k - 13k
      newProfit = Math.floor(Math.random() * 5000) + 10000; // 10k - 15k
    } else {
      // Cereals, Pulses, etc.
      newBudget = Math.floor(Math.random() * 10000) + 12000; // 12k - 22k
      newProfit = Math.floor(Math.random() * 10000) + 10000; // 10k - 20k
    }

    // Round to nearest 500
    newBudget = Math.round(newBudget / 500) * 500;
    newProfit = Math.round(newProfit / 500) * 500;

    return {
      ...crop,
      budgetPerAcre: newBudget,
      profitPotential: newProfit
    };
  });

  const newCropsString = JSON.stringify(cropsArray, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'");
  
  const newFileContent = fileContent.replace(/export const crops: Crop\[\] = \[[\s\S]*?\];/, `export const crops: Crop[] = ${newCropsString};`);
  
  fs.writeFileSync('src/data/crops.ts', newFileContent);
  console.log('Updated realistic finances in crops.ts');
} else {
  console.log('Could not find crops array');
}
