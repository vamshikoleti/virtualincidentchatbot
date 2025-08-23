import React from 'react';
import { User, Shield, Users, Crown, Settings } from 'lucide-react';

const roles = [
  { id: 'L1', name: 'L1 Support', icon: User, description: 'Basic support level' },
  { id: 'L2', name: 'L2 Support', icon: Shield, description: 'Advanced support level' },
  { id: 'SME', name: 'Subject Matter Expert', icon: Users, description: 'Domain expert' },
  { id: 'Manager', name: 'Manager', icon: Crown, description: 'Management level' },
  { id: 'Security', name: 'Security', icon: Settings, description: 'Security team' },
];

interface UserRoleSelectorProps {
  selectedRole: string;
  onRoleChange: (role: string) => void;
}

const UserRoleSelector: React.FC<UserRoleSelectorProps> = ({ selectedRole, onRoleChange }) => {
  return (
    <div className="bg-white border rounded-lg p-4">
      <h3 className="text-lg font-semibold mb-3">Select Your Role</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {roles.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.id;
          
          return (
            <button
              key={role.id}
              onClick={() => onRoleChange(role.id)}
              className={`
                p-3 rounded-lg border-2 transition-all duration-200 text-left
                ${isSelected
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }
              `}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${isSelected ? 'text-primary-500' : 'text-gray-500'}`} />
                <div>
                  <div className="font-medium">{role.name}</div>
                  <div className="text-sm text-gray-500">{role.description}</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-sm text-gray-500 mt-3">
        Your role determines what information you can access and view.
      </p>
    </div>
  );
};

export default UserRoleSelector; 