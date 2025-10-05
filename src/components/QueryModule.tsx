import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Trash2, Gift } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Textarea from './ui/Textarea';

interface QueryModuleProps {
  onQuery: (addresses: string[]) => void;
  onClaim: (addresses: string[]) => void;
  loading: boolean;
  claimLoading: boolean;
  hasUnclaimedRebates: boolean;
}

const QueryModule: React.FC<QueryModuleProps> = ({
  onQuery,
  onClaim,
  loading,
  claimLoading,
  hasUnclaimedRebates
}) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  const parseAddresses = (input: string): string[] => {
    return input
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);
  };

  const validateAddresses = (addresses: string[]): boolean => {
    if (addresses.length === 0) {
      setError('请输入至少一个 Solana 地址');
      return false;
    }

    // 简单的 Solana 地址格式验证
    const solanaAddressRegex = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
    const invalidAddresses = addresses.filter(addr => !solanaAddressRegex.test(addr));
    
    if (invalidAddresses.length > 0) {
      setError(`检测到无效的 Solana 地址格式：${invalidAddresses.length} 个`);
      return false;
    }

    setError(null);
    return true;
  };

  const handleQuery = () => {
    const addresses = parseAddresses(inputValue);
    if (validateAddresses(addresses)) {
      onQuery(addresses);
    }
  };

  const handleClaim = () => {
    const addresses = parseAddresses(inputValue);
    if (validateAddresses(addresses)) {
      onClaim(addresses);
    }
  };

  const handleClear = () => {
    setInputValue('');
    setError(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <Card className="p-6">
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-100 mb-2">
              返佣查询
            </h2>
            <p className="text-gray-400 text-sm">
              输入您的 Solana 地址来查询可用的返佣金额
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Solana 地址
              </label>
              <Textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="请输入一个或多个 Solana 地址，每行一个...&#10;&#10;示例：&#10;7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU&#10;DjVE6JNiYqPL2QXyCjtBgghXjESCo6uTrp1KMaqNdLB1"
                error={error}
                rows={6}
                disabled={loading || claimLoading}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Button
                variant="primary"
                onClick={handleQuery}
                loading={loading}
                disabled={loading || claimLoading}
                icon={<Search className="w-4 h-4" />}
                className="md:col-span-1"
              >
                {loading ? '查询中...' : '查询'}
              </Button>

              <Button
                variant="secondary"
                onClick={handleClear}
                disabled={loading || claimLoading}
                icon={<Trash2 className="w-4 h-4" />}
              >
                清空输入
              </Button>

              <Button
                variant={hasUnclaimedRebates ? "primary" : "secondary"}
                onClick={handleClaim}
                loading={claimLoading}
                disabled={!hasUnclaimedRebates || loading || claimLoading}
                icon={<Gift className="w-4 h-4" />}
              >
                {claimLoading ? '领取中...' : 'Claim'}
              </Button>
            </div>

            {inputValue && (
              <div className="text-sm text-gray-400 px-1">
                已输入 {parseAddresses(inputValue).length} 个地址
              </div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default QueryModule;