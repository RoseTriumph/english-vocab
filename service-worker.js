/**
 * ============================================================
 * 马卡龙单词打卡 PWA - Service Worker
 * 实现静态资源离线缓存，断网下完整使用全部功能
 * ============================================================
 */

// 缓存名称（更新应用时修改版本号即可自动更新缓存）
const CACHE_NAME = 'macaron-english-v1.0.0';

// 需要预缓存的静态资源列表
const PRECACHE_URLS = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './manifest.json',
    // Chart.js CDN（离线时降级处理，不影响核心功能）
    'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js',
];

// ==================== 安装事件：预缓存核心资源 ====================
self.addEventListener('install', (event) => {
    console.log('📦 Service Worker: 正在安装...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('📦 Service Worker: 预缓存资源中...');
                // 逐个缓存，即使某个失败也不影响其他
                return Promise.allSettled(
                    PRECACHE_URLS.map(url =>
                        cache.add(url).catch(err => {
                            console.warn('⚠️ 预缓存失败（非关键）:', url, err.message);
                        })
                    )
                );
            })
            .then(() => {
                console.log('📦 Service Worker: 安装完成，跳过等待');
                return self.skipWaiting();
            })
    );
});

// ==================== 激活事件：清理旧缓存 ====================
self.addEventListener('activate', (event) => {
    console.log('📦 Service Worker: 正在激活...');
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames
                        .filter((name) => name !== CACHE_NAME)
                        .map((name) => {
                            console.log('🗑️ 清理旧缓存:', name);
                            return caches.delete(name);
                        })
                );
            })
            .then(() => {
                console.log('📦 Service Worker: 激活完成，接管所有页面');
                return self.clients.claim();
            })
    );
});

// ==================== 请求拦截：缓存优先策略 ====================
self.addEventListener('fetch', (event) => {
    // 只处理 GET 请求
    if (event.request.method !== 'GET') return;

    // 跳过 chrome-extension 和非 http/https 请求
    const url = new URL(event.request.url);
    if (!url.protocol.startsWith('http')) return;

    event.respondWith(
        caches.match(event.request)
            .then((cachedResponse) => {
                // 缓存命中：直接返回缓存
                if (cachedResponse) {
                    // 后台更新缓存（Stale-While-Revalidate）
                    updateCache(event.request, CACHE_NAME);
                    return cachedResponse;
                }

                // 缓存未命中：发起网络请求
                return fetch(event.request)
                    .then((networkResponse) => {
                        // 仅缓存成功响应
                        if (networkResponse && networkResponse.status === 200) {
                            const responseClone = networkResponse.clone();
                            caches.open(CACHE_NAME).then((cache) => {
                                cache.put(event.request, responseClone);
                            });
                        }
                        return networkResponse;
                    })
                    .catch((error) => {
                        // 网络失败，返回离线页面（仅对页面请求）
                        console.warn('🌐 网络请求失败，应用离线运行中:', event.request.url);
                        // 对于导航请求，返回缓存的首页
                        if (event.request.mode === 'navigate') {
                            return caches.match('./index.html');
                        }
                        // 其他资源：静默失败
                        throw error;
                    });
            })
    );
});

// ==================== 后台缓存更新 ====================
function updateCache(request, cacheName) {
    fetch(request)
        .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
                caches.open(cacheName).then((cache) => {
                    cache.put(request, networkResponse);
                });
            }
        })
        .catch(() => {
            // 静默失败 - 更新失败不影响当前缓存
        });
}

// ==================== 消息处理 ====================
self.addEventListener('message', (event) => {
    if (event.data && event.data.action === 'skipWaiting') {
        self.skipWaiting();
    }
});

console.log('📦 Service Worker 脚本已加载，等待安装事件...');
