import csv
import random
import os

def generate_dataset():
    crops = ["rice", "sugarcane", "millet", "cotton", "wheat"]
    irrigations = ["drip", "sprinkler", "flood"]
    fertilizers = ["low", "medium", "high"]
    
    rows = []
    
    # Generate 800 synthetic records
    for i in range(800):
        crop = random.choice(crops)
        size = round(random.uniform(1.0, 50.0), 1)
        soil = round(random.uniform(10.0, 100.0), 1)
        organic = random.choice([0, 1])
        irr = random.choice(irrigations)
        fert = random.choice(fertilizers)
        temp = round(random.uniform(12.0, 42.0), 1)
        rain = round(random.uniform(15.0, 160.0), 1)
        
        # Exact factors from carbon_engine
        crop_factors = {"rice": 1.2, "sugarcane": 2.0, "millet": 1.8, "cotton": 1.0, "wheat": 1.2}
        c_factor = crop_factors[crop]
        o_factor = 1.3 if organic == 1 else 1.0
        
        irr_factors = {"drip": 1.4, "sprinkler": 1.2, "flood": 1.0}
        i_factor = irr_factors[irr]
        
        fert_factors = {"low": 1.3, "medium": 1.0, "high": 0.7}
        f_factor = fert_factors[fert]
        
        # Climate factor approximation
        clim_factor = 1.0
        if temp > 35:
            clim_factor -= 0.15
        elif temp < 15:
            clim_factor -= 0.10
            
        if rain < 50:
            clim_factor -= 0.20
        elif rain > 120:
            clim_factor -= 0.10
            
        if 20 <= temp <= 30 and 60 <= rain <= 100:
            clim_factor += 0.10
            
        clim_factor = max(0.5, min(1.3, clim_factor))
        
        # Base credit calculation
        credits = size * c_factor * (soil / 100.0) * o_factor * i_factor * f_factor * clim_factor
        
        # Add slight realistic variation (noise) of +/- 5%
        credits *= random.uniform(0.95, 1.05)
        credits = round(credits, 2)
        
        rows.append([
            crop, size, soil, organic, irr, fert, temp, rain, credits
        ])
        
    base_dir = os.path.dirname(__file__)
    csv_path = os.path.join(base_dir, "synthetic_dataset.csv")
    
    with open(csv_path, "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow([
            "crop_type", "farm_size", "soil_score", "organic", "irrigation", "fertilizer_usage", "temperature", "rainfall", "carbon_credits"
        ])
        writer.writerows(rows)
        
    print(f"Generated synthetic agricultural dataset at: {csv_path}")

if __name__ == "__main__":
    generate_dataset()
