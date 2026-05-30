import React from 'react';
import { motion } from 'motion/react';
import { vehicles } from '../data/vehicles';
import VehicleCard from '../components/VehicleCard';

export default function Inventory() {
  return (
    <div style={{ padding: 'clamp(4rem, 8vw, 8rem) 0', background: '#F5F5F5', minHeight: '100vh' }}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 5vw, 4rem)' }}>
          <p className="text-overline" style={{ marginBottom: '0.75rem' }}>Full Collection</p>
          <h1 className="headline-section" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>Explore Our Inventory</h1>
        </motion.div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'clamp(1.5rem, 2vw, 2rem)' }}>
          {vehicles.map((v, i) => <VehicleCard key={v.id} vehicle={v} index={i} />)}
        </div>
      </div>
    </div>
  );
}
