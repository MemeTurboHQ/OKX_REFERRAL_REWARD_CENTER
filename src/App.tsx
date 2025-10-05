import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap } from 'lucide-react';
import InvitationModule from './components/InvitationModule';
import QueryModule from './components/QueryModule';
import ResultsTable from './components/ResultsTable';
import { fetchRebateInfo, claimRebates } from './lib/api';
import { RebateData, InvitationInfo } from './types';

// 模拟邀请信息
const mockInvitationInfo: InvitationInfo = {
  inviteLink: 'https://web3.okx.com/ul/joindex?ref=TURBO20',
  inviteCode: 'TURBO20'
};

function App() {
  const [results, setResults] = useState<RebateData[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [claimLoading, setClaimLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  // 查询返佣信息
  const handleQuery = async (addresses: string[]) => {
    setLoading(true);
    setError(null);
    setMessage(null);
    
    try {
      const response = await fetchRebateInfo(addresses);
      if (response.success) {
        setResults(response.data);
        setMessage(response.message || null);
      } else {
        setError(response.message || '查询失败');
        setResults([]);
      }
    } catch (err) {
      setError('网络错误，请稍后重试');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  // 领取返佣
  const handleClaim = async (addresses: string[]) => {
    if (!results || results.length === 0) return;
    
    setClaimLoading(true);
    setError(null);
    setMessage(null);
    
    try {
      const response = await claimRebates(addresses);
      if (response.success) {
        // 更新结果中的状态
        const updatedResults = results.map(item => ({
          ...item,
          status: addresses.includes(item.address) && item.status === 'Unclaimed' 
            ? 'Claimed' as const
            : item.status
        }));
        setResults(updatedResults);
        setMessage(response.message || '领取成功');
      } else {
        setError(response.message || '领取失败');
      }
    } catch (err) {
      setError('网络错误，请稍后重试');
    } finally {
      setClaimLoading(false);
    }
  };

  // 检查是否有未领取的返佣
  const hasUnclaimedRebates = results && results.some(item => item.status === 'Unclaimed');

  // 清除消息的延时效果
  React.useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* 背景纹理 */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(138,43,226,0.1),transparent_50%),radial-gradient(circle_at_70%_70%,rgba(79,70,229,0.1),transparent_50%)]" />
      
      {/* 主内容 */}
      <div className="relative">
        {/* 顶部标题 */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center py-12"
        >
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                MEMETURBO
              </h1>
              <Sparkles className="w-8 h-8 text-purple-400" />
            </div>
            <p className="text-gray-400 text-lg">
              额外 20% 的OKX WEB3交易返佣
            </p>
          </div>
        </motion.header>

        {/* 消息通知 */}
        {message && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-4 right-4 z-50 bg-green-500/20 border border-green-500/30 text-green-400 px-6 py-3 rounded-xl backdrop-blur-lg shadow-xl"
          >
            {message}
          </motion.div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-4 right-4 z-50 bg-red-500/20 border border-red-500/30 text-red-400 px-6 py-3 rounded-xl backdrop-blur-lg shadow-xl"
          >
            {error}
          </motion.div>
        )}

        {/* 主体内容 */}
        <main className="container mx-auto px-4 pb-12 space-y-8 max-w-4xl">
          <InvitationModule invitationInfo={mockInvitationInfo} />
          
          <QueryModule
            onQuery={handleQuery}
            onClaim={handleClaim}
            loading={loading}
            claimLoading={claimLoading}
            hasUnclaimedRebates={!!hasUnclaimedRebates}
          />
          
          <ResultsTable
            results={results}
            loading={loading}
            error={error}
          />
        </main>

        {/* 页脚 */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center py-8 text-gray-500 text-sm"
        >
          <div className="container mx-auto px-4">
            <p>© 2025 <a href='https://github.com/MemeTurboHQ'>MEMETURBO</a>. 保留所有权利</p>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}

export default App;