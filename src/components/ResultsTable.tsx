import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Clock, Gift, AlertCircle } from 'lucide-react';
import Card from './ui/Card';
import { SkeletonTable } from './ui/Skeleton';
import { RebateData } from '@/types';

interface ResultsTableProps {
  results: RebateData[] | null;
  loading: boolean;
  error?: string | null;
}

const ResultsTable: React.FC<ResultsTableProps> = ({ results, loading, error }) => {
  const StatusBadge: React.FC<{ status: 'Claimed' | 'Unclaimed' }> = ({ status }) => {
    const isClaimed = status === 'Claimed';
    
    return (
      <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
        isClaimed 
          ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
          : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
      }`}>
        {isClaimed ? (
          <CheckCircle className="w-3 h-3" />
        ) : (
          <Clock className="w-3 h-3" />
        )}
        {isClaimed ? '已领取' : '未领取'}
      </div>
    );
  };

  const formatAddress = (address: string) => {
    if (address.length <= 12) return address;
    return `${address.slice(0, 6)}...${address.slice(-6)}`;
  };

  const EmptyState: React.FC = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-12 space-y-4"
    >
      <div className="w-16 h-16 mx-auto rounded-full bg-gray-700/50 flex items-center justify-center">
        <Gift className="w-8 h-8 text-gray-400" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-300 mb-2">
          开始查询您的返佣
        </h3>
        <p className="text-gray-500 text-sm">
          在上方输入框中输入 Solana 地址，然后点击查询按钮
        </p>
      </div>
    </motion.div>
  );

  const ErrorState: React.FC<{ message: string }> = ({ message }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-12 space-y-4"
    >
      <div className="w-16 h-16 mx-auto rounded-full bg-red-500/20 flex items-center justify-center">
        <AlertCircle className="w-8 h-8 text-red-400" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-red-400 mb-2">
          查询错误
        </h3>
        <p className="text-gray-400 text-sm">
          {message}
        </p>
      </div>
    </motion.div>
  );

  const NoResultsState: React.FC = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-12 space-y-4"
    >
      <div className="w-16 h-16 mx-auto rounded-full bg-gray-700/50 flex items-center justify-center">
        <AlertCircle className="w-8 h-8 text-gray-400" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-300 mb-2">
          未找到返佣记录
        </h3>
        <p className="text-gray-500 text-sm">
          您输入的地址暂无可用返佣，请检查地址是否正确
        </p>
      </div>
    </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
    >
      <Card className="p-6">
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-100 mb-2">
              查询结果
            </h2>
            <p className="text-gray-400 text-sm">
              您的返佣记录和统计信息
            </p>
          </div>

          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <SkeletonTable />
              </motion.div>
            ) : error ? (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <ErrorState message={error} />
              </motion.div>
            ) : !results ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <EmptyState />
              </motion.div>
            ) : results.length === 0 ? (
              <motion.div
                key="no-results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <NoResultsState />
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* 统计信息 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-700/30 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-purple-400">
                      {results.length}
                    </div>
                    <div className="text-sm text-gray-400">总记录数</div>
                  </div>
                  <div className="bg-gray-700/30 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-green-400">
                      {results.reduce((sum, item) => sum + item.amount, 0).toString()}
                    </div>
                    <div className="text-sm text-gray-400">总返佣金额 (SOL)</div>
                  </div>
                  <div className="bg-gray-700/30 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-amber-400">
                      {results.filter(item => item.status === 'Unclaimed').length}
                    </div>
                    <div className="text-sm text-gray-400">未领取数量</div>
                  </div>
                </div>

                {/* 表格 */}
                <div className="overflow-hidden rounded-xl bg-gray-700/20">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gray-700/40">
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            地址
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            返佣金额
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            状态
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            更新日期
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.map((item, index) => (
                          <motion.tr
                            key={item.address}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="border-t border-gray-700/30 hover:bg-gray-700/20 transition-colors"
                          >
                            <td className="px-6 py-4">
                              <div className="font-mono text-sm text-gray-100">
                                {formatAddress(item.address)}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-lg font-semibold text-purple-400">
                                {item.amount.toString()} {item.currency}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <StatusBadge status={item.status} />
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-gray-400">
                                {item.lastUpdated}
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>
    </motion.div>
  );
};

export default ResultsTable;