const fs = require('fs');

const karnatakaDistricts = [
  'Mandya', 'Mysuru', 'Belagavi', 'Dharwad', 'Kolar', 
  'Tumakuru', 'Chitradurga', 'Hassan', 'Shivamogga', 'Raichur', 
  'Ballari', 'Koppal', 'Bidar', 'Kalaburagi', 'Chikkamagaluru', 
  'Kodagu', 'Dakshina Kannada', 'Udupi', 'Uttara Kannada', 'Bagalkot', 
  'Vijayapura', 'Gadag', 'Haveri', 'Davanagere', 'Bengaluru Rural', 
  'Chikkaballapura', 'Yadgir', 'Chamarajanagar'
];

const getDistricts = (count) => {
  const shuffled = [...karnatakaDistricts].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

const fileContent = fs.readFileSync('src/data/crops.ts', 'utf-8');

const match = fileContent.match(/export const crops: Crop\[\] = (\[[\s\S]*?\]);/);
if (match) {
  let cropsArray = eval(match[1]);
  
  cropsArray = cropsArray.map(crop => {
    const newBudget = Math.round((crop.budgetPerAcre * 80) / 1000) * 1000;
    const newProfit = Math.round((crop.profitPotential * 80) / 1000) * 1000;
    const locations = getDistricts(Math.floor(Math.random() * 3) + 2);
    const keyword = crop.name.split(' ')[0].toLowerCase();
    
    const newImage = `https://loremflickr.com/600/400/${keyword}`;

    return {
      ...crop,
      budgetPerAcre: newBudget,
      profitPotential: newProfit,
      locationSuitability: locations,
      image: newImage
    };
  });

  const newCropsString = JSON.stringify(cropsArray, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'");
  
  const newFileContent = fileContent.replace(/export const crops: Crop\[\] = \[[\s\S]*?\];/, `export const crops: Crop[] = ${newCropsString};`);
  
  fs.writeFileSync('src/data/crops.ts', newFileContent);
  console.log('Updated crops.ts');
} else {
  console.log('Could not find crops array');
}
