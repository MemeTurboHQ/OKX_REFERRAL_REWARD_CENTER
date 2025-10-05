import { api_check } from '@/core/request';
import { RebateData, ApiResponse } from '@/types';

// 模拟返佣数据库
const mockRebateDatabase: RebateData[] = [
  {
    address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    amount: 125.50,
    currency: 'USDC',
    status: 'Unclaimed',
    lastUpdated: '2025-10-05'
  },
  {
    address: 'DjVE6JNiYqPL2QXyCjtBgghXjESCo6uTrp1KMaqNdLB1',
    amount: 89.25,
    currency: 'USDC',
    status: 'Claimed',
    lastUpdated: '2025-10-04'
  },
  {
    address: 'CwGGhj4T2gGp5xZrFKBJyBQ2GUgZX3iH8Qj4XgMUX3QV',
    amount: 256.75,
    currency: 'USDC',
    status: 'Unclaimed',
    lastUpdated: '2025-10-03'
  },
  {
    address: 'BmPQTa7K5M6hGQx8YqNWxbT3fEgGpF1jHzR9kCZMnDpL',
    amount: 45.80,
    currency: 'USDC',
    status: 'Claimed',
    lastUpdated: '2025-10-02'
  },
  {
    address: 'FzRKxYgDa2mQrJvP4kLwCbHtN8sX7eGiUtMn5VqZxpBW',
    amount: 312.15,
    currency: 'USDC',
    status: 'Unclaimed',
    lastUpdated: '2025-10-01'
  }
];

// 验证 Solana 地址格式
const isValidSolanaAddress = (address: string): boolean => {
  // Solana 地址通常是 32-44 字符的 base58 编码字符串
  const solanaAddressRegex = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
  return solanaAddressRegex.test(address.trim());
};

// 获取返佣信息
export const fetchRebateInfo = async (addresses: string[]): Promise<ApiResponse<RebateData[]>> => {
  // 模拟网络延迟
  // await new Promise(resolve => setTimeout(resolve, 1500));

  try {
    // 验证地址格式
    const validAddresses = addresses.filter(addr => {
      const cleanAddr = addr.trim();
      return cleanAddr && isValidSolanaAddress(cleanAddr);
    });
    
    if (validAddresses.length === 0) {
      return {
        success: false,
        data: [],
        message: '未找到有效的 Solana 地址格式'
      };
    }
    
    // 查询匹配的返佣数据
    // const results = mockRebateDatabase.filter(item => 
    //   validAddresses.includes(item.address)
    // );

    const ret = await api_check({address:validAddresses})
    console.log("ret",ret)
    const retArray = []
    for(let i of ret.data)
    {
      retArray.push(
        {
          address: i.address,
          amount: i.total/1e9,
          currency: 'SOL',
          status: 'Unclaimed',
          lastUpdated: (new Date()).toLocaleDateString()
        }
      )
    }
    console.log(retArray)
    const results = retArray.filter(item => 
      validAddresses.includes(item.address)
    );

    return {
      success: true,
      data: results,
      message: results.length > 0 ? `找到 ${results.length} 条返佣记录` : '未找到相关返佣记录'
    };
  } catch (error) {
    return {
      success: false,
      data: [],
      message: '查询过程中发生错误，请稍后重试'
    };
  }
};

// 模拟 Claim 操作
export const claimRebates = async (addresses: string[]): Promise<ApiResponse<{ claimedCount: number }>> => {
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  try {
    // 查找可领取的返佣
    const unclaimedRebates = mockRebateDatabase.filter(item => 
      addresses.includes(item.address) && item.status === 'Unclaimed'
    );
    
    // 模拟领取操作
    unclaimedRebates.forEach(item => {
      item.status = 'Claimed';
      item.lastUpdated = new Date().toISOString().split('T')[0];
    });
    
    return {
      success: true,
      data: { claimedCount: unclaimedRebates.length },
      message: `成功领取 ${unclaimedRebates.length} 笔返佣`
    };
  } catch (error) {
    return {
      success: false,
      data: { claimedCount: 0 },
      message: '领取过程中发生错误，请稍后重试'
    };
  }
};