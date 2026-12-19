// 4-Series Page Roadmap (interactive season preview drawer)
const SEASONS = [
  {
    id: 's1',
    pill: '▶ S1: DSA Patterns',
    title: 'Series 1: DSA Patterns (60 Reels)',
    status: 'ACTIVE NOW',
    tone: 'cyan',
    summary:
      'Covers all 18 core coding interview patterns using the NeetCode / Blind 75 core. Tight, visual, zero filler.',
    topics: [
      'Arrays & Hashing (Day 06 Complete)',
      'Two Pointers (Day 08 Live) & Sliding Window',
      'Stack & Binary Search',
      'Linked Lists, Trees & Tries',
      'Heaps, Backtracking, Graphs & Intervals',
      'Greedy, Advanced Graphs, 1D/2D DP & Bit Math',
    ],
  },
  {
    id: 's2',
    pill: 'S2: System Design',
    title: 'Series 2: System Design in 60s (30 Reels)',
    status: 'COMING NEXT',
    tone: 'emerald',
    summary:
      'Stickmen running physical warehouses and restaurants make distributed systems click in 60 seconds.',
    topics: [
      'Load Balancers & Health Checks',
      'Rate Limiters (Token Bucket / Sliding Window)',
      'Consistent Hashing Rings',
      'Caching Strategies (Write-Through / Write-Behind)',
      'Message Queues (Kafka) & Backpressure',
      'Database Sharding & Hot Keys',
    ],
  },
  {
    id: 's3',
    pill: 'S3: Databases & Backends',
    title: 'Series 3: How Databases & Backends Actually Work (20 Reels)',
    status: 'PLANNED',
    tone: 'cyan',
    summary:
      'Under-the-hood server & storage internals—how production backends actually behave under real load.',
    topics: [
      'B-Tree Indexing & Page Splits',
      'ACID Transactions, Locks & MVCC',
      'Connection Pooling & Thread Exhaustion',
      'REST vs. gRPC (JSON vs. Protobuf)',
      'Docker Containers (Namespaces & cgroups)',
      'Memory Leaks, GC Pauses & OOM Kills',
    ],
  },
  {
    id: 's4',
    pill: 'S4: Production AI',
    title: 'Series 4: Production AI Engineering (25 Reels)',
    status: 'PLANNED',
    tone: 'gold',
    summary:
      'Stripped of hype and shown as real engineering systems—from tokens and vectors to reliable agent loops.',
    topics: [
      'Tokenization & Context Latency Budgets',
      'Vector Search, Embeddings & HNSW',
      'RAG Failure Modes & Hybrid Reranking',
      'Structured Outputs & JSON Schema Retries',
      'Agent Loops, Tool Calling & Guardrails',
      'Production Evals & Cost Optimization',
    ],
  },
];

// Interactive 18-Pattern Master Order (with curated NeetCode / Blind 75 core problems)
const PATTERN_TIERS = [
  {
    level: 'LEVEL 1 • FOUNDATIONS',
    tone: 'cyan',
    patterns: [
      {
        id: 'arrays-hashing',
        name: 'Arrays & Hashing',
        hint: '"Have I seen this before?" → Reach for a HashSet / HashMap.',
        problems: [
          {
            id: 'lc-217',
            title: '217. Contains Duplicate',
            difficulty: 'Easy',
            url: 'https://leetcode.com/problems/contains-duplicate/',
            reelDay: 'DAY 01',
          },
          {
            id: 'lc-242',
            title: '242. Valid Anagram',
            difficulty: 'Easy',
            url: 'https://leetcode.com/problems/valid-anagram/',
            reelDay: 'DAY 02',
          },
          {
            id: 'lc-1',
            title: '1. Two Sum',
            difficulty: 'Easy',
            url: 'https://leetcode.com/problems/two-sum/',
            reelDay: 'DAY 03',
          },
          {
            id: 'lc-49',
            title: '49. Group Anagrams',
            difficulty: 'Medium',
            url: 'https://leetcode.com/problems/group-anagrams/',
            reelDay: 'DAY 04',
          },
          {
            id: 'lc-347',
            title: '347. Top K Frequent Elements',
            difficulty: 'Medium',
            url: 'https://leetcode.com/problems/top-k-frequent-elements/',
            reelDay: 'DAY 05',
          },
          {
            id: 'lc-238',
            title: '238. Product of Array Except Self',
            difficulty: 'Medium',
            url: 'https://leetcode.com/problems/product-of-array-except-self/',
            reelDay: 'DAY 06',
          },
        ],
      },
      {
        id: 'two-pointers',
        name: 'Two Pointers',
        hint: 'Sorted array or palindrome symmetry? Move L & R inward in O(n).',
        problems: [
          {
            id: 'lc-125',
            title: '125. Valid Palindrome',
            difficulty: 'Easy',
            url: 'https://leetcode.com/problems/valid-palindrome/',
            reelDay: 'DAY 07',
          },
          { id: 'lc-15', title: '15. 3Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/3sum/', reelDay: 'DAY 08' },
          { id: 'lc-11', title: '11. Container With Most Water', difficulty: 'Medium', url: 'https://leetcode.com/problems/container-with-most-water/' },
        ],
      },
      {
        id: 'sliding-window',
        name: 'Sliding Window',
        hint: 'Contiguous subarray/substring constraint? Expand right, shrink left.',
        problems: [
          { id: 'lc-121', title: '121. Best Time to Buy & Sell Stock', difficulty: 'Easy', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
          { id: 'lc-3', title: '3. Longest Substring Without Repeating', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
          { id: 'lc-76', title: '76. Minimum Window Substring', difficulty: 'Hard', url: 'https://leetcode.com/problems/minimum-window-substring/' },
        ],
      },
      {
        id: 'stack',
        name: 'Stack',
        hint: 'Nested pairs or "next greater element"? Track unresolved items LIFO.',
        problems: [
          { id: 'lc-20', title: '20. Valid Parentheses', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-parentheses/' },
          { id: 'lc-155', title: '155. Min Stack', difficulty: 'Medium', url: 'https://leetcode.com/problems/min-stack/' },
          { id: 'lc-739', title: '739. Daily Temperatures', difficulty: 'Medium', url: 'https://leetcode.com/problems/daily-temperatures/' },
        ],
      },
      {
        id: 'binary-search',
        name: 'Binary Search',
        hint: 'Monotonic search space or sorted answer range? Cut in half each step.',
        problems: [
          { id: 'lc-704', title: '704. Binary Search', difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-search/' },
          { id: 'lc-33', title: '33. Search in Rotated Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
          { id: 'lc-875', title: '875. Koko Eating Bananas', difficulty: 'Medium', url: 'https://leetcode.com/problems/koko-eating-bananas/' },
        ],
      },
      {
        id: 'linked-lists',
        name: 'Linked Lists',
        hint: 'Use dummy heads + fast/slow pointers to avoid null-edge headaches.',
        problems: [
          { id: 'lc-206', title: '206. Reverse Linked List', difficulty: 'Easy', url: 'https://leetcode.com/problems/reverse-linked-list/' },
          { id: 'lc-21', title: '21. Merge Two Sorted Lists', difficulty: 'Easy', url: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
          { id: 'lc-141', title: '141. Linked List Cycle', difficulty: 'Easy', url: 'https://leetcode.com/problems/linked-list-cycle/' },
        ],
      },
    ],
  },
  {
    level: 'LEVEL 2 • CORE DATA STRUCTURES',
    tone: 'emerald',
    patterns: [
      {
        id: 'trees',
        name: 'Trees',
        hint: 'Solve for left & right subtrees first (DFS), or level-by-level (BFS).',
        problems: [
          { id: 'lc-226', title: '226. Invert Binary Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/invert-binary-tree/' },
          { id: 'lc-102', title: '102. Binary Tree Level Order', difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
          { id: 'lc-235', title: '235. Lowest Common Ancestor of BST', difficulty: 'Medium', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/' },
        ],
      },
      {
        id: 'tries',
        name: 'Tries',
        hint: 'Prefix dictionary lookups across many strings in O(word_length).',
        problems: [
          { id: 'lc-208', title: '208. Implement Trie (Prefix Tree)', difficulty: 'Medium', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
          { id: 'lc-211', title: '211. Design Add & Search Words', difficulty: 'Medium', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' },
          { id: 'lc-212', title: '212. Word Search II', difficulty: 'Hard', url: 'https://leetcode.com/problems/word-search-ii/' },
        ],
      },
      {
        id: 'heaps',
        name: 'Heaps / Priority Queue',
        hint: '"Top K" or streaming min/max? Maintain a size-K heap in O(n log K).',
        problems: [
          { id: 'lc-703', title: '703. Kth Largest Element in Stream', difficulty: 'Easy', url: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/' },
          { id: 'lc-215', title: '215. Kth Largest Element in Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
          { id: 'lc-295', title: '295. Find Median from Data Stream', difficulty: 'Hard', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
        ],
      },
      {
        id: 'backtracking',
        name: 'Backtracking',
        hint: '"All combinations/subsets/paths"? Choose → Explore → Undo.',
        problems: [
          { id: 'lc-78', title: '78. Subsets', difficulty: 'Medium', url: 'https://leetcode.com/problems/subsets/' },
          { id: 'lc-39', title: '39. Combination Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/combination-sum/' },
          { id: 'lc-79', title: '79. Word Search', difficulty: 'Medium', url: 'https://leetcode.com/problems/word-search/' },
        ],
      },
      {
        id: 'graphs',
        name: 'Graphs',
        hint: 'Grid/network connectivity → DFS/BFS with visited; dependencies → Topo Sort.',
        problems: [
          { id: 'lc-200', title: '200. Number of Islands', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-islands/' },
          { id: 'lc-133', title: '133. Clone Graph', difficulty: 'Medium', url: 'https://leetcode.com/problems/clone-graph/' },
          { id: 'lc-207', title: '207. Course Schedule', difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule/' },
        ],
      },
      {
        id: 'intervals',
        name: 'Intervals',
        hint: 'Sort by start time first, then check prev.end >= curr.start.',
        problems: [
          { id: 'lc-56', title: '56. Merge Intervals', difficulty: 'Medium', url: 'https://leetcode.com/problems/merge-intervals/' },
          { id: 'lc-57', title: '57. Insert Interval', difficulty: 'Medium', url: 'https://leetcode.com/problems/insert-interval/' },
          { id: 'lc-435', title: '435. Non-overlapping Intervals', difficulty: 'Medium', url: 'https://leetcode.com/problems/non-overlapping-intervals/' },
        ],
      },
    ],
  },
  {
    level: 'LEVEL 3 • BOSS LEVEL',
    tone: 'gold',
    patterns: [
      {
        id: 'greedy',
        name: 'Greedy',
        hint: 'Local best choice stays globally optimal (jumps, gas, kadane).',
        problems: [
          { id: 'lc-53', title: '53. Maximum Subarray', difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-subarray/' },
          { id: 'lc-55', title: '55. Jump Game', difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game/' },
          { id: 'lc-134', title: '134. Gas Station', difficulty: 'Medium', url: 'https://leetcode.com/problems/gas-station/' },
        ],
      },
      {
        id: 'adv-graphs',
        name: 'Advanced Graphs',
        hint: 'Weighted shortest path → Dijkstra; dynamic connectivity → Union-Find.',
        problems: [
          { id: 'lc-743', title: '743. Network Delay Time', difficulty: 'Medium', url: 'https://leetcode.com/problems/network-delay-time/' },
          { id: 'lc-1584', title: '1584. Min Cost to Connect All Points', difficulty: 'Medium', url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/' },
          { id: 'lc-787', title: '787. Cheapest Flights Within K Stops', difficulty: 'Medium', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/' },
        ],
      },
      {
        id: '1d-dp',
        name: '1D Dynamic Programming',
        hint: 'Overlapping subproblems in 1 state index? Cache dp[i] from base cases.',
        problems: [
          { id: 'lc-70', title: '70. Climbing Stairs', difficulty: 'Easy', url: 'https://leetcode.com/problems/climbing-stairs/' },
          { id: 'lc-198', title: '198. House Robber', difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber/' },
          { id: 'lc-322', title: '322. Coin Change', difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change/' },
        ],
      },
      {
        id: '2d-dp',
        name: '2D Dynamic Programming',
        hint: 'Two strings or grid coordinates? State = dp[i][j] transition table.',
        problems: [
          { id: 'lc-62', title: '62. Unique Paths', difficulty: 'Medium', url: 'https://leetcode.com/problems/unique-paths/' },
          { id: 'lc-1143', title: '1143. Longest Common Subsequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-common-subsequence/' },
          { id: 'lc-72', title: '72. Edit Distance', difficulty: 'Medium', url: 'https://leetcode.com/problems/edit-distance/' },
        ],
      },
      {
        id: 'bit-manip',
        name: 'Bit Manipulation',
        hint: 'x ^ x = 0 cancels duplicates; n & (n - 1) strips the lowest set bit.',
        problems: [
          { id: 'lc-136', title: '136. Single Number', difficulty: 'Easy', url: 'https://leetcode.com/problems/single-number/' },
          { id: 'lc-191', title: '191. Number of 1 Bits', difficulty: 'Easy', url: 'https://leetcode.com/problems/number-of-1-bits/' },
          { id: 'lc-338', title: '338. Counting Bits', difficulty: 'Easy', url: 'https://leetcode.com/problems/counting-bits/' },
        ],
      },
      {
        id: 'math-geo',
        name: 'Math & Geometry',
        hint: 'Matrix layer rotation, transpose+reverse, or cycle detection via Floyd.',
        problems: [
          { id: 'lc-48', title: '48. Rotate Image', difficulty: 'Medium', url: 'https://leetcode.com/problems/rotate-image/' },
          { id: 'lc-54', title: '54. Spiral Matrix', difficulty: 'Medium', url: 'https://leetcode.com/problems/spiral-matrix/' },
          { id: 'lc-202', title: '202. Happy Number', difficulty: 'Easy', url: 'https://leetcode.com/problems/happy-number/' },
        ],
      },
    ],
  },
];

/**
 * Easy 1-object-per-day expansion:
 * Duplicate an object below at the top of EPISODES whenever you post a new Reel!
 */
const EPISODES = [
  {
    id: 'day-08',
    series: 's1',
    dayNum: '08',
    dayLabel: 'DAY 08 / 60',
    badgeTone: 'cyan',
    dmKeyword: 'THREESUM',
    reelUrl: '',
    categories: ['pattern', 'code', 'cheatsheet'],
    title: '3Sum — Sort + Two Pointers Seesaw',
    summary:
      'Three nested loops hit O(n³) TLE and emit duplicates. Sort once, fix anchor i (skipping identical a), and walk L/R pointers like a sorted Two Sum (>0: R--, <0: L++) in O(n²) time.',
    badComplexity: 'O(n³) Triple Loop',
    goodComplexity: 'O(n²) Time | Sort + 2Ptr',
    patternQuestion: '"Ek element fix karke baaki problem ko sorted Two Sum bana sakte hain?"',
    githubUrl: 'https://github.com/rajatstacks/s1-dsa-patterns/tree/main/day-08-3sum',
    cheatSheetImg: './assets/day08_cover.png',
    solveProblem: { label: '15. 3Sum', url: 'https://leetcode.com/problems/3sum/' },
    practiceLinks: [
      { label: '11. Container With Most Water', url: 'https://leetcode.com/problems/container-with-most-water/' },
      { label: '125. Valid Palindrome', url: 'https://leetcode.com/problems/valid-palindrome/' },
      { label: '1. Two Sum', url: 'https://leetcode.com/problems/two-sum/' },
    ],
    code: {
      Python: `def threeSum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res = []
    for i, a in enumerate(nums):
        if i > 0 and a == nums[i - 1]:
            continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = a + nums[l] + nums[r]
            if s > 0:
                r -= 1
            elif s < 0:
                l += 1
            else:
                res.append([a, nums[l], nums[r]])
                l += 1
                while l < r and nums[l] == nums[l - 1]:
                    l += 1
    return res`,
      'C++': `vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> res;
    int n = (int)nums.size();
    for (int i = 0; i < n; ++i) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = nums[i] + nums[l] + nums[r];
            if (s > 0) --r;
            else if (s < 0) ++l;
            else {
                res.push_back({nums[i], nums[l], nums[r]});
                ++l;
                while (l < r && nums[l] == nums[l - 1]) ++l;
            }
        }
    }
    return res;
}`,
      Java: `public List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> res = new ArrayList<>();
    for (int i = 0; i < nums.length; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = nums.length - 1;
        while (l < r) {
            int s = nums[i] + nums[l] + nums[r];
            if (s > 0) r--;
            else if (s < 0) l++;
            else {
                res.add(Arrays.asList(nums[i], nums[l], nums[r]));
                l++;
                while (l < r && nums[l] == nums[l - 1]) l++;
            }
        }
    }
    return res;
}`,
      JavaScript: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const s = nums[i] + nums[l] + nums[r];
      if (s > 0) r--;
      else if (s < 0) l++;
      else {
        res.push([nums[i], nums[l], nums[r]]);
        l++;
        while (l < r && nums[l] === nums[l - 1]) l++;
      }
    }
  }
  return res;
}`,
    },
  },
  {
    id: 'day-07',
    series: 's1',
    dayNum: '07',
    dayLabel: 'DAY 07 / 60',
    badgeTone: 'cyan',
    dmKeyword: 'PALINDROME',
    reelUrl: 'https://www.instagram.com/p/DhGZbu-zD-U/',
    categories: ['pattern', 'code', 'cheatsheet'],
    title: 'Valid Palindrome — In-Place Two Pointers',
    summary:
      'Cloning a cleaned/reversed string wastes O(n) memory and fails O(1) space. Place Left at start and Right at end, skip non-alphanumerics, compare lowercase chars, and walk inward in O(n) time and O(1) space.',
    badComplexity: 'O(n) Space | Clean+Rev',
    goodComplexity: 'O(n) Time | O(1) Space',
    patternQuestion: '"Symmetry check karna hai toh dono ends se andar aao?"',
    githubUrl: 'https://github.com/rajatstacks/s1-dsa-patterns/tree/main/day-07-valid-palindrome',
    cheatSheetImg: './assets/day07_cover.png',
    solveProblem: { label: '125. Valid Palindrome', url: 'https://leetcode.com/problems/valid-palindrome/' },
    practiceLinks: [
      { label: '15. 3Sum', url: 'https://leetcode.com/problems/3sum/' },
      { label: '11. Container With Most Water', url: 'https://leetcode.com/problems/container-with-most-water/' },
      { label: '167. Two Sum II - Sorted Array', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
    ],
    code: {
      Python: `def isPalindrome(s: str) -> bool:
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum():
            l += 1
        while l < r and not s[r].isalnum():
            r -= 1
        if s[l].lower() != s[r].lower():
            return False
        l, r = l + 1, r - 1
    return True`,
      'C++': `bool isPalindrome(string s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        while (l < r && !isalnum((unsigned char)s[l])) l++;
        while (l < r && !isalnum((unsigned char)s[r])) r--;
        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) {
            return false;
        }
        l++;
        r--;
    }
    return true;
}`,
      Java: `public boolean isPalindrome(String s) {
    int l = 0, r = s.length() - 1;
    while (l < r) {
        while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
        while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
        if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) {
            return false;
        }
        l++;
        r--;
    }
    return true;
}`,
      JavaScript: `function isPalindrome(s) {
  let l = 0, r = s.length - 1;
  while (l < r) {
    while (l < r && !/[a-zA-Z0-9]/.test(s[l])) l++;
    while (l < r && !/[a-zA-Z0-9]/.test(s[r])) r--;
    if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;
    l++;
    r--;
  }
  return true;
}`,
    },
  },
  {
    id: 'day-06',
    series: 's1',
    dayNum: '06',
    dayLabel: 'DAY 06 / 60',
    badgeTone: 'cyan',
    dmKeyword: 'PREFIXPROD',
    reelUrl: 'https://www.instagram.com/p/DhDT3E7zJxb/',
    categories: ['pattern', 'code', 'cheatsheet'],
    title: 'Product of Array Except Self — 2-Pass Prefix x Suffix',
    summary:
      'Division ("/") is banned and crashes on zeros. Split every element into Left (Prefix L->R) and Right (Suffix R->L) in two clean in-place passes in O(n) time and O(1) extra space.',
    badComplexity: 'O(n²) Loops / Ban "/"',
    goodComplexity: 'O(n) Time | O(1) Space',
    patternQuestion: '"Product except self without / ?" → Prefix (L->R) x Suffix (R->L).',
    githubUrl: 'https://github.com/rajatstacks/s1-dsa-patterns/tree/main/day-06-product-except-self',
    cheatSheetImg: './assets/day06_cover.png',
    solveProblem: { label: '238. Product of Array Except Self', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
    practiceLinks: [
      { label: '347. Top K Frequent Elements', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
      { label: '125. Valid Palindrome', url: 'https://leetcode.com/problems/valid-palindrome/' },
      { label: '49. Group Anagrams', url: 'https://leetcode.com/problems/group-anagrams/' },
    ],
    code: {
      Python: `def productExceptSelf(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [1] * n
    pre = 1
    for i in range(n):
        res[i] = pre
        pre *= nums[i]
    post = 1
    for i in range(n - 1, -1, -1):
        res[i] *= post
        post *= nums[i]
    return res`,
      'C++': `vector<int> productExceptSelf(vector<int>& nums) {
    int n = (int)nums.size();
    vector<int> res(n, 1);
    int pre = 1;
    for (int i = 0; i < n; ++i) {
        res[i] = pre;
        pre *= nums[i];
    }
    int post = 1;
    for (int i = n - 1; i >= 0; --i) {
        res[i] *= post;
        post *= nums[i];
    }
    return res;
}`,
      Java: `public int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] res = new int[n];
    int pre = 1;
    for (int i = 0; i < n; i++) {
        res[i] = pre;
        pre *= nums[i];
    }
    int post = 1;
    for (int i = n - 1; i >= 0; i--) {
        res[i] *= post;
        post *= nums[i];
    }
    return res;
}`,
      JavaScript: `function productExceptSelf(nums) {
  const n = nums.length;
  const res = new Array(n).fill(1);
  let pre = 1;
  for (let i = 0; i < n; i++) {
    res[i] = pre;
    pre *= nums[i];
  }
  let post = 1;
  for (let i = n - 1; i >= 0; i--) {
    res[i] *= post;
    post *= nums[i];
  }
  return res;
}`,
    },
  },
  {
    id: 'day-05',
    series: 's1',
    dayNum: '05',
    dayLabel: 'DAY 05 / 60',
    badgeTone: 'cyan',
    dmKeyword: 'TOPKFREQ',
    reelUrl: 'https://www.instagram.com/p/DhBCvR4zLkn/',
    categories: ['pattern', 'code', 'cheatsheet'],
    title: 'Top K Frequent Elements — Bucket Sort Floors',
    summary:
      'Sorting counts takes O(n log n) — and is banned. Since max frequency never exceeds array length N, use frequency as your bucket index and sweep top-down in O(n).',
    badComplexity: 'O(n log n) Sort Counts',
    goodComplexity: 'O(n) Time | Bucket Sort',
    patternQuestion: '"Max frequency <= size N?" → Bucket Index = Freq in O(n).',
    githubUrl: 'https://github.com/rajatstacks/s1-dsa-patterns/tree/main/day-05-top-k-frequent',
    cheatSheetImg: './assets/day05_cover.png',
    solveProblem: { label: '347. Top K Frequent Elements', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
    practiceLinks: [
      { label: '238. Product of Array Except Self', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
      { label: '49. Group Anagrams', url: 'https://leetcode.com/problems/group-anagrams/' },
      { label: '1. Two Sum', url: 'https://leetcode.com/problems/two-sum/' },
    ],
    code: {
      Python: `from collections import Counter

def topKFrequent(nums: list[int], k: int) -> list[int]:
    count = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for n, c in count.items():
        buckets[c].append(n)
    res = []
    for f in range(len(buckets) - 1, 0, -1):
        res.extend(buckets[f])
        if len(res) >= k:
            return res[:k]
    return res`,
      'C++': `vector<int> topKFrequent(vector<int>& nums, int k) {
    unordered_map<int, int> count;
    for (int n : nums) count[n]++;
    vector<vector<int>> buckets(nums.size() + 1);
    for (const auto& [n, c] : count) buckets[c].push_back(n);
    vector<int> res;
    for (int f = (int)buckets.size() - 1; f > 0 && (int)res.size() < k; --f) {
        for (int n : buckets[f]) {
            res.push_back(n);
            if ((int)res.size() == k) return res;
        }
    }
    return res;
}`,
      Java: `public int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> count = new HashMap<>();
    for (int n : nums) count.put(n, count.getOrDefault(n, 0) + 1);
    List<List<Integer>> buckets = new ArrayList<>(nums.length + 1);
    for (int i = 0; i <= nums.length; i++) buckets.add(new ArrayList<>());
    for (var e : count.entrySet()) buckets.get(e.getValue()).add(e.getKey());
    int[] res = new int[k];
    int idx = 0;
    for (int f = buckets.size() - 1; f > 0 && idx < k; f--) {
        for (int n : buckets.get(f)) {
            res[idx++] = n;
            if (idx == k) return res;
        }
    }
    return res;
}`,
      JavaScript: `function topKFrequent(nums, k) {
  const count = new Map();
  for (const n of nums) count.set(n, (count.get(n) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [n, c] of count.entries()) buckets[c].push(n);
  const res = [];
  for (let f = buckets.length - 1; f > 0; f--) {
    for (const n of buckets[f]) {
      res.push(n);
      if (res.length === k) return res;
    }
  }
  return res;
}`,
    },
  },
  {
    id: 'day-04',
    series: 's1',
    dayNum: '04',
    dayLabel: 'DAY 04 / 60',
    badgeTone: 'cyan',
    dmKeyword: 'GROUPANA',
    reelUrl: 'https://www.instagram.com/p/Dg-MT06T9Mn/',
    categories: ['pattern', 'code', 'cheatsheet'],
    title: 'Group Anagrams — 26-Slot Fingerprint',
    summary:
      'Stop sorting every string in O(m·n log n). Scan a–z letter frequencies into a 26-slot tuple key and route matching anagrams into HashMap buckets in O(m·n).',
    badComplexity: 'O(m·n log n) Sort Each',
    goodComplexity: 'O(m·n) Time | Tuple Key',
    patternQuestion: '"Common fingerprint to group anagrams?" → Reach for tuple(count) HashMap.',
    githubUrl: 'https://github.com/rajatstacks/s1-dsa-patterns/tree/main/day-04-group-anagrams',
    cheatSheetImg: './assets/day04_cover.png',
    solveProblem: { label: '49. Group Anagrams', url: 'https://leetcode.com/problems/group-anagrams/' },
    practiceLinks: [
      { label: '242. Valid Anagram', url: 'https://leetcode.com/problems/valid-anagram/' },
      { label: '1. Two Sum', url: 'https://leetcode.com/problems/two-sum/' },
      { label: '347. Top K Frequent Elements', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
    ],
    code: {
      Python: `from collections import defaultdict

def groupAnagrams(strs: list[str]) -> list[list[str]]:
    res = defaultdict(list)
    for s in strs:
        count = [0] * 26
        for c in s:
            count[ord(c) - 97] += 1
        res[tuple(count)].append(s)
    return list(res.values())`,
      'C++': `vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string, vector<string>> res;
    for (const string& s : strs) {
        array<int, 26> count{};
        for (char c : s) count[c - 'a']++;
        string key;
        for (int f : count) key += to_string(f) + '#';
        res[key].push_back(s);
    }
    vector<vector<string>> ans;
    for (auto& [_, g] : res) ans.push_back(move(g));
    return ans;
}`,
      Java: `public List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> res = new HashMap<>();
    for (String s : strs) {
        int[] count = new int[26];
        for (char c : s.toCharArray()) count[c - 'a']++;
        String key = Arrays.toString(count);
        res.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(res.values());
}`,
      JavaScript: `function groupAnagrams(strs) {
  const res = new Map();
  for (const s of strs) {
    const count = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) {
      count[s.charCodeAt(i) - 97]++;
    }
    const key = count.join('#');
    if (!res.has(key)) res.set(key, []);
    res.get(key).push(s);
  }
  return Array.from(res.values());
}`,
    },
  },
  {
    id: 'day-03',
    series: 's1',
    dayNum: '03',
    dayLabel: 'DAY 03 / 60',
    badgeTone: 'cyan',
    dmKeyword: 'TWOSUM',
    reelUrl: 'https://www.instagram.com/reel/Dg8Av_OTrNM/',
    categories: ['pattern', 'code', 'cheatsheet'],
    title: 'Two Sum — Missing Partner HashMap',
    summary:
      'Stop running O(n²) nested loops. Flip the question to "Who is my missing partner?" and store { value: index } in a HashMap locker for an O(1) instant hit.',
    badComplexity: 'O(n²) Brute Force (TLE)',
    goodComplexity: 'O(n) Time | O(n) Space',
    patternQuestion: '"Do I need a missing target partner?" → Reach for a HashMap.',
    githubUrl: 'https://github.com/rajatstacks/s1-dsa-patterns/tree/main/day-03-two-sum',
    cheatSheetImg: './assets/day03_cover.png',
    solveProblem: { label: '1. Two Sum', url: 'https://leetcode.com/problems/two-sum/' },
    practiceLinks: [
      { label: '217. Contains Duplicate', url: 'https://leetcode.com/problems/contains-duplicate/' },
      { label: '242. Valid Anagram', url: 'https://leetcode.com/problems/valid-anagram/' },
      { label: '49. Group Anagrams', url: 'https://leetcode.com/problems/group-anagrams/' },
    ],
    code: {
      Python: `def twoSum(nums: list[int], target: int) -> list[int]:
    seen = {}  # value -> index
    for i, num in enumerate(nums):
        diff = target - num
        if diff in seen:
            return [seen[diff], i]
        seen[num] = i
    return []`,
      'C++': `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); ++i) {
        int diff = target - nums[i];
        if (seen.count(diff)) return {seen[diff], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
      Java: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int diff = target - nums[i];
        if (seen.containsKey(diff)) {
            return new int[] { seen.get(diff), i };
        }
        seen.put(nums[i], i);
    }
    return new int[] {};
}`,
      JavaScript: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (seen.has(diff)) return [seen.get(diff), i];
    seen.set(nums[i], i);
  }
  return [];
}`,
    },
  },
  {
    id: 'day-02',
    series: 's1',
    dayNum: '02',
    dayLabel: 'DAY 02 / 60',
    badgeTone: 'cyan',
    dmKeyword: 'ANAGRAM',
    reelUrl: 'https://www.instagram.com/p/Dg5FftuTVOc/',
    categories: ['pattern', 'code', 'cheatsheet'],
    title: 'Valid Anagram — 26-Slot Frequency Array',
    summary:
      'Skip O(n log n) sorting. Forget order and count a–z frequencies on a 26-slot board: +1 for string 1, -1 for string 2, all zeros = exact anagram.',
    badComplexity: 'O(n log n) Sorting',
    goodComplexity: 'O(n) Time | O(1) Space',
    patternQuestion: '"Same characters rearranged?" → Use a 26-slot Frequency Array.',
    githubUrl: 'https://github.com/rajatstacks/s1-dsa-patterns/tree/main/day-02-valid-anagram',
    cheatSheetImg: './assets/day02_cover.png',
    solveProblem: { label: '242. Valid Anagram', url: 'https://leetcode.com/problems/valid-anagram/' },
    practiceLinks: [
      { label: '49. Group Anagrams', url: 'https://leetcode.com/problems/group-anagrams/' },
      { label: '1. Two Sum', url: 'https://leetcode.com/problems/two-sum/' },
    ],
    code: {
      Python: `def isAnagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    count = [0] * 26
    for i in range(len(s)):
        count[ord(s[i]) - 97] += 1
        count[ord(t[i]) - 97] -= 1
    return all(c == 0 for c in count)`,
      'C++': `bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    array<int, 26> count{};
    for (size_t i = 0; i < s.size(); ++i) {
        count[s[i] - 'a']++;
        count[t[i] - 'a']--;
    }
    for (int c : count) {
        if (c != 0) return false;
    }
    return true;
}`,
      Java: `public boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;
        count[t.charAt(i) - 'a']--;
    }
    for (int c : count) {
        if (c != 0) return false;
    }
    return true;
}`,
      JavaScript: `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = new Int32Array(26);
  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - 97]++;
    count[t.charCodeAt(i) - 97]--;
  }
  for (let i = 0; i < 26; i++) {
    if (count[i] !== 0) return false;
  }
  return true;
}`,
    },
  },
  {
    id: 'day-01',
    series: 's1',
    dayNum: '01',
    dayLabel: 'DAY 01 / 60',
    badgeTone: 'cyan',
    dmKeyword: 'HASHSET',
    reelUrl: 'https://www.instagram.com/p/Dg2iUVnT3j6/',
    categories: ['pattern', 'code', 'cheatsheet'],
    title: 'Contains Duplicate — HashSet Pattern',
    summary:
      'Stop comparing every element backwards in O(n²). Carry a Seen-Bag (HashSet) for instant O(1) lookup as you scan once.',
    badComplexity: 'O(n²) Brute Force (TLE)',
    goodComplexity: 'O(n) Time | O(n) Space',
    patternQuestion: '"Have I seen this before?" → Reach for a HashSet.',
    githubUrl: 'https://github.com/rajatstacks/s1-dsa-patterns/tree/main/day-01-contains-duplicate',
    cheatSheetImg: './assets/day01_cover.png',
    solveProblem: { label: '217. Contains Duplicate', url: 'https://leetcode.com/problems/contains-duplicate/' },
    practiceLinks: [
      { label: '242. Valid Anagram', url: 'https://leetcode.com/problems/valid-anagram/' },
      { label: '1. Two Sum', url: 'https://leetcode.com/problems/two-sum/' },
    ],
    code: {
      Python: `def containsDuplicate(nums: list[int]) -> bool:
    seen = set()
    for num in nums:
        if num in seen:
            return True
        seen.add(num)
    return False`,
      'C++': `bool containsDuplicate(vector<int>& nums) {
    unordered_set<int> seen;
    for (int num : nums) {
        if (seen.count(num)) return true;
        seen.insert(num);
    }
    return false;
}`,
      Java: `public boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int num : nums) {
        if (!seen.add(num)) return true;
    }
    return false;
}`,
      JavaScript: `function containsDuplicate(nums) {
  const seen = new Set();
  for (const num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }
  return false;
}`,
    },
  },
  {
    id: 'day-00',
    series: 's1',
    dayNum: '00',
    dayLabel: 'DAY 00 / 60',
    badgeTone: 'gold',
    dmKeyword: 'ROADMAP',
    reelUrl: 'https://www.instagram.com/p/Dg0BUD9Tr3N/',
    categories: ['roadmap', 'cheatsheet'],
    title: '18 Core DSA Patterns — Complete 60-Day Order',
    summary:
      'Stop grinding 3,000 random LeetCode problems. Master these exact 18 patterns across 3 levels in 60 visual breakdowns.',
    badComplexity: '3,000+ Random Problems',
    goodComplexity: '18 Patterns • 60 Days',
    patternQuestion: 'Follow the exact order: Level 1 (Foundations) → Level 2 (Core DS) → Level 3 (Boss).',
    githubUrl: 'https://github.com/rajatstacks/s1-dsa-patterns/tree/main/day-00-roadmap',
    cheatSheetImg: './assets/day00_cover.png',
    practiceLinks: [{ label: 'Open Interactive 18-Pattern Tracker ↑', url: '#roadmap-tracker' }],
    code: null,
  },
  // ADD NEXT EPISODE HERE: copy day-03 object above and update id, series, dayNum, dayLabel, dmKeyword, reelUrl, title, and code!
];
