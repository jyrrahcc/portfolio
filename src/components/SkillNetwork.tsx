import { useState, useEffect, memo, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const skillNodes = [
  // Center - Main Skills
  { id: 'react', name: 'React', category: 'frontend', x: 50, y: 30, size: 80, level: 95 },
  { id: 'typescript', name: 'TypeScript', category: 'language', x: 30, y: 50, size: 75, level: 92 },
  { id: 'javascript', name: 'JavaScript', category: 'language', x: 25, y: 40, size: 75, level: 94 },
  { id: 'nodejs', name: 'Node.js', category: 'backend', x: 70, y: 50, size: 75, level: 93 },
  { id: 'aspnet', name: 'ASP.NET', category: 'backend', x: 50, y: 70, size: 70, level: 91 },
  
  // Languages Cluster
  { id: 'html', name: 'HTML', category: 'language', x: 20, y: 30, size: 65, level: 96 },
  { id: 'css', name: 'CSS', category: 'language', x: 20, y: 60, size: 65, level: 97 },
  { id: 'csharp', name: 'C#', category: 'language', x: 35, y: 65, size: 65, level: 93 },
  
  // Frontend Cluster
  { id: 'nextjs', name: 'Next.js', category: 'frontend', x: 40, y: 20, size: 65, level: 92 },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend', x: 60, y: 20, size: 60, level: 96 },
  { id: 'remix', name: 'Remix', category: 'frontend', x: 70, y: 30, size: 55, level: 90 },
  
  // Backend Cluster
  { id: 'nestjs', name: 'NestJS', category: 'backend', x: 80, y: 60, size: 60, level: 90 },
  
  // Database Cluster
  { id: 'postgresql', name: 'PostgreSQL', category: 'database', x: 35, y: 75, size: 55, level: 93 },
  { id: 'mongodb', name: 'MongoDB', category: 'database', x: 25, y: 75, size: 55, level: 91 },
  { id: 'mysql', name: 'MySQL', category: 'database', x: 45, y: 82, size: 55, level: 92 },
  { id: 'mssql', name: 'MSSQL', category: 'database', x: 40, y: 88, size: 50, level: 90 },
  { id: 'dynamodb', name: 'DynamoDB', category: 'database', x: 30, y: 85, size: 48, level: 90 },
  
  // Tools Cluster
  { id: 'git', name: 'Git', category: 'tools', x: 15, y: 45, size: 55, level: 96 },
  { id: 'github', name: 'GitHub', category: 'tools', x: 15, y: 55, size: 55, level: 95 },
  { id: 'docker', name: 'Docker', category: 'tools', x: 85, y: 45, size: 50, level: 90 },
  { id: 'redis', name: 'Redis', category: 'tools', x: 85, y: 65, size: 50, level: 92 },
  { id: 'kafka', name: 'Kafka', category: 'tools', x: 80, y: 75, size: 48, level: 90 },
  { id: 'n8n', name: 'n8n', category: 'tools', x: 75, y: 82, size: 48, level: 91 },
  { id: 'postman', name: 'Postman', category: 'tools', x: 10, y: 35, size: 55, level: 94 },
  { id: 'jira', name: 'Jira', category: 'tools', x: 10, y: 25, size: 50, level: 92 },
  { id: 'aws-lambda', name: 'AWS Lambda', category: 'tools', x: 90, y: 30, size: 50, level: 91 },
  { id: 'azure', name: 'Azure', category: 'tools', x: 90, y: 40, size: 50, level: 91 },
];

const connections = [
  // Language connections
  { from: 'html', to: 'css' },
  { from: 'javascript', to: 'typescript' },
  { from: 'javascript', to: 'react' },
  { from: 'typescript', to: 'react' },
  { from: 'csharp', to: 'aspnet' },
  
  // Frontend connections
  { from: 'react', to: 'nextjs' },
  { from: 'react', to: 'remix' },
  { from: 'react', to: 'tailwind' },
  { from: 'nextjs', to: 'tailwind' },
  
  // Backend connections
  { from: 'javascript', to: 'nodejs' },
  { from: 'typescript', to: 'nodejs' },
  { from: 'nodejs', to: 'nestjs' },
  { from: 'csharp', to: 'aspnet' },
  
  // Database connections
  { from: 'nodejs', to: 'postgresql' },
  { from: 'nodejs', to: 'mongodb' },
  { from: 'nestjs', to: 'postgresql' },
  { from: 'nestjs', to: 'mongodb' },
  { from: 'aspnet', to: 'mysql' },
  { from: 'aspnet', to: 'mssql' },
  { from: 'aws-lambda', to: 'dynamodb' },
  
  // Tools connections
  { from: 'react', to: 'git' },
  { from: 'git', to: 'github' },
  { from: 'nodejs', to: 'docker' },
  { from: 'nestjs', to: 'redis' },
  { from: 'aws-lambda', to: 'kafka' },
  { from: 'nodejs', to: 'n8n' },
  { from: 'nodejs', to: 'postman' },
  { from: 'aws-lambda', to: 'azure' },
];

const categoryColors = {
  frontend: 'from-purple-500 to-pink-500',
  backend: 'from-green-500 to-emerald-500',
  language: 'from-blue-500 to-cyan-500',
  database: 'from-orange-500 to-red-500',
  tools: 'from-indigo-500 to-purple-500',
};

const SkillNetwork = memo(() => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const isMobile = !useMediaQuery('(min-width: 768px)');
  const scale = isMobile ? 0.55 : 1;

  const getRelatedNodes = useCallback((nodeId: string) => {
    const related = new Set<string>([nodeId]);
    connections.forEach(conn => {
      if (conn.from === nodeId) related.add(conn.to);
      if (conn.to === nodeId) related.add(conn.from);
    });
    return related;
  }, []);

  const relatedNodes = useMemo(() => 
    hoveredNode ? getRelatedNodes(hoveredNode) : new Set<string>(),
    [hoveredNode, getRelatedNodes]
  );

  const filteredNodes = useMemo(() => 
    selectedCategory
      ? skillNodes.filter(node => node.category === selectedCategory)
      : skillNodes,
    [selectedCategory]
  );

  const handleNodeHover = useCallback((nodeId: string | null) => {
    setHoveredNode(nodeId);
  }, []);

  const handleCategoryChange = useCallback((category: string | null) => {
    setSelectedCategory(category);
  }, []);

  return (
    <div className="w-full">
      {/* Category Filters */}
      <ScrollReveal>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            onClick={() => handleCategoryChange(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background outline-none ${
              !selectedCategory
                ? 'bg-accent text-white shadow-glow'
                : 'bg-muted/50 hover:bg-muted text-foreground'
            }`}
            aria-pressed={!selectedCategory}
          >
            All Skills
          </button>
          {Object.keys(categoryColors).map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all capitalize focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background outline-none ${
                selectedCategory === category
                  ? 'bg-accent text-white shadow-glow'
                  : 'bg-muted/50 hover:bg-muted text-foreground'
              }`}
              aria-pressed={selectedCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
      </ScrollReveal>

      {/* Network Visualization */}
      <ScrollReveal delay={200}>
        <div className="glass-premium rounded-3xl p-8 relative overflow-hidden" style={{ minHeight: '500px' }}>
          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {connections.map((conn, index) => {
              const fromNode = skillNodes.find(n => n.id === conn.from);
              const toNode = skillNodes.find(n => n.id === conn.to);
              if (!fromNode || !toNode) return null;

              const isActive = !hoveredNode || relatedNodes.has(conn.from) || relatedNodes.has(conn.to);
              const isHighlighted = hoveredNode && (relatedNodes.has(conn.from) && relatedNodes.has(conn.to));

              return (
                <motion.line
                  key={index}
                  x1={`${fromNode.x}%`}
                  y1={`${fromNode.y}%`}
                  x2={`${toNode.x}%`}
                  y2={`${toNode.y}%`}
                  stroke={isHighlighted ? 'hsl(var(--accent))' : 'hsl(var(--muted-foreground))'}
                  strokeWidth={isHighlighted ? 2 : 1}
                  strokeOpacity={isActive ? (isHighlighted ? 0.6 : 0.2) : 0.05}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: index * 0.05 }}
                />
              );
            })}
          </svg>

          {/* Skill Nodes */}
          {filteredNodes.map((node, index) => {
            const isActive = !hoveredNode || relatedNodes.has(node.id);
            const isHovered = hoveredNode === node.id;

            return (
              <motion.div
                key={node.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  width: `${node.size * scale}px`,
                  height: `${node.size * scale}px`,
                }}
                onMouseEnter={() => handleNodeHover(node.id)}
                onMouseLeave={() => handleNodeHover(null)}
                onClick={() => isMobile && handleNodeHover(isHovered ? null : node.id)}
              >
                <motion.div
                  animate={{
                    scale: isHovered ? 1.2 : isActive ? 1 : 0.9,
                    opacity: isActive ? 1 : 0.3,
                  }}
                  className={`w-full h-full rounded-2xl bg-gradient-to-br ${
                    categoryColors[node.category as keyof typeof categoryColors]
                  } flex items-center justify-center cursor-pointer shadow-lg hover:shadow-colored transition-all relative group`}
                >
                  {/* Skill Name */}
                  <span className={isMobile ? "text-white font-bold text-[9px] text-center px-0.5 leading-tight" : "text-white font-bold text-xs md:text-sm text-center px-2"}>
                    {node.name}
                  </span>

                  {/* Tooltip */}
                  <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="glass-premium rounded-lg px-3 py-2 text-xs whitespace-nowrap shadow-xl">
                      <p className="font-semibold text-foreground">{node.name}</p>
                      <p className="text-accent text-xs">Proficiency: {node.level}%</p>
                      <p className="text-muted-foreground text-xs capitalize">{node.category}</p>
                    </div>
                  </div>

                  {/* Pulse Effect */}
                  {isHovered && (
                    <motion.div
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${
                        categoryColors[node.category as keyof typeof categoryColors]
                      }`}
                      initial={{ scale: 1, opacity: 0.5 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </ScrollReveal>

      {/* Legend */}
      <ScrollReveal delay={400}>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">
              {isMobile ? "Tap" : "Hover over"} skills to see relationships
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {Object.entries(categoryColors).map(([category, gradient]) => (
                <div key={category} className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded bg-gradient-to-r ${gradient}`} />
                  <span className="text-xs text-foreground capitalize">{category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
});

SkillNetwork.displayName = 'SkillNetwork';

export default SkillNetwork;
