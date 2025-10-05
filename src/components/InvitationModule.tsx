import React from 'react';
import { motion } from 'framer-motion';
import { Copy, ExternalLink, Check } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import { useClipboard } from '@/hooks/useClipboard';
import { InvitationInfo } from '@/types';

interface InvitationModuleProps {
  invitationInfo: InvitationInfo;
}

const InvitationModule: React.FC<InvitationModuleProps> = ({ invitationInfo }) => {
  const linkClipboard = useClipboard();
  const codeClipboard = useClipboard();

  const handleOpenLink = () => {
    window.open(invitationInfo.inviteLink, '_blank');
  };

  const InputField: React.FC<{
    label: string;
    value: string;
    onCopy: () => void;
    copied: boolean;
  }> = ({ label, value, onCopy, copied }) => (
    <div className="space-y-2">
      <label className="block text-gray-300 text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          type="text"
          value={value}
          readOnly
          className="w-full bg-gray-800 text-gray-100 placeholder-gray-500 rounded-xl px-4 py-3 pr-12 transition-all duration-300 shadow-[inset_4px_4px_8px_rgba(0,0,0,0.5),inset_-4px_-4px_8px_rgba(255,255,255,0.05)] border border-gray-700/50 focus:outline-none focus:shadow-[inset_2px_2px_6px_rgba(0,0,0,0.6),inset_-2px_-2px_6px_rgba(255,255,255,0.08),0_0_12px_rgba(138,43,226,0.4)] focus:border-purple-500/50"
        />
        <button
          onClick={onCopy}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-gray-700/50 hover:bg-gray-600/50 transition-colors duration-200 group"
          aria-label={`复制${label}`}
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-400" />
          ) : (
            <Copy className="w-4 h-4 text-gray-400 group-hover:text-gray-200" />
          )}
        </button>
      </div>
      {copied && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-green-400 text-sm px-1"
        >
          已复制！
        </motion.p>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <Card className="p-6">
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-100 mb-2">
              我的邀请
            </h2>
            <p className="text-gray-400 text-sm">
              分享您的邀请链接或邀请码，获取更多返佣奖励
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-1">
            <InputField
              label="邀请链接"
              value={invitationInfo.inviteLink}
              onCopy={() => linkClipboard.copy(invitationInfo.inviteLink)}
              copied={linkClipboard.copied}
            />
            
            <InputField
              label="邀请码"
              value={invitationInfo.inviteCode}
              onCopy={() => codeClipboard.copy(invitationInfo.inviteCode)}
              copied={codeClipboard.copied}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              variant="primary"
              onClick={() => linkClipboard.copy(invitationInfo.inviteLink)}
              className="flex-1"
              icon={linkClipboard.copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            >
              {linkClipboard.copied ? '已复制链接' : '复制链接'}
            </Button>
            
            <Button
              variant="secondary"
              onClick={handleOpenLink}
              icon={<ExternalLink className="w-4 h-4" />}
            >
              打开
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default InvitationModule;