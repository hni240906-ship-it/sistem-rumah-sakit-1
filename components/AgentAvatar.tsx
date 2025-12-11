import React from 'react';
import { AgentRole } from '../types';
import { AGENTS } from '../constants';
import { Activity, Users, FileText, CreditCard, Network, User, Bot } from 'lucide-react';

interface AgentAvatarProps {
  role: AgentRole;
  size?: 'sm' | 'md' | 'lg';
}

const AgentAvatar: React.FC<AgentAvatarProps> = ({ role, size = 'md' }) => {
  const config = AGENTS[role] || AGENTS[AgentRole.COORDINATOR];
  
  const sizeClasses = {
    sm: 'w-8 h-8 p-1.5',
    md: 'w-10 h-10 p-2',
    lg: 'w-12 h-12 p-2.5',
  };

  const IconComponent = () => {
    switch (config.iconName) {
      case 'Activity': return <Activity className="w-full h-full text-white" />;
      case 'Users': return <Users className="w-full h-full text-white" />;
      case 'FileText': return <FileText className="w-full h-full text-white" />;
      case 'CreditCard': return <CreditCard className="w-full h-full text-white" />;
      case 'Network': return <Network className="w-full h-full text-white" />;
      case 'User': return <User className="w-full h-full text-white" />;
      default: return <Bot className="w-full h-full text-white" />;
    }
  };

  return (
    <div className={`${sizeClasses[size]} ${config.color} rounded-full flex items-center justify-center shadow-md ring-2 ring-white`}>
      <IconComponent />
    </div>
  );
};

export default AgentAvatar;