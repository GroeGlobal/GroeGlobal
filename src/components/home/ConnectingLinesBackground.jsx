import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const ConnectingLinesBackground = () => {
  const { nodes, connections } = useMemo(() => {
    const numNodes = 160; // Doubled the number of nodes
    const connectionRadius = 15; // Adjusted radius for new density
    const maxConnectionsPerNode = 3;

    // Generate nodes
    const nodes = Array.from({ length: numNodes }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));

    // Generate connections
    const connections = [];
    const nodeConnections = new Array(numNodes).fill(0);

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodeConnections[i] >= maxConnectionsPerNode || nodeConnections[j] >= maxConnectionsPerNode) {
          continue;
        }

        const d = Math.sqrt(Math.pow(nodes[i].x - nodes[j].x, 2) + Math.pow(nodes[i].y - nodes[j].y, 2));
        if (d < connectionRadius) {
          connections.push({ from: nodes[i], to: nodes[j], id: `${i}-${j}` });
          nodeConnections[i]++;
          nodeConnections[j]++;
        }
      }
    }
    return { nodes, connections };
  }, []);

  return (
    <div className="absolute inset-0 z-0 opacity-25">
      <svg width="100%" height="100%" preserveAspectRatio="xMidYMid slice" viewBox="0 0 100 100">
        {connections.map((conn, i) => (
          <motion.line
            key={`line-${conn.id}`}
            x1={conn.from.x}
            y1={conn.from.y}
            x2={conn.to.x}
            y2={conn.to.y}
            stroke="var(--groe-yellow)"
            strokeWidth="0.1"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 0.2, 0], // Made twice as transparent
              x1: [conn.from.x, conn.from.x + (Math.random() - 0.5) * 4, conn.from.x],
              y1: [conn.from.y, conn.from.y + (Math.random() - 0.5) * 4, conn.from.y],
              x2: [conn.to.x, conn.to.x + (Math.random() - 0.5) * 4, conn.to.x],
              y2: [conn.to.y, conn.to.y + (Math.random() - 0.5) * 4, conn.to.y]
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}

        {nodes.map(node => (
          <motion.circle
            key={`node-${node.id}`}
            cx={node.x}
            cy={node.y}
            r="0.3"
            fill="var(--groe-yellow)"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.25, 0], // Made twice as transparent
              cx: [node.x, node.x + (Math.random() - 0.5) * 6, node.x],
              cy: [node.y, node.y + (Math.random() - 0.5) * 6, node.y]
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 1.5,
              ease: "easeInOut"
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default ConnectingLinesBackground;