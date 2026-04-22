<template>
  <div class="home">
    <div class="header">
      <h1>cyhAI超级智能体</h1>
      <p>探索AI的无限可能</p>
    </div>
    <div class="app-list">
      <router-link to="/study-app" class="app-card">
        <div class="app-icon love-icon">
          <div class="heart-icon">💻</div>
        </div>
        <h2>AI编程大师</h2>
        <p>智能编程顾问，帮你解决编程问题</p>
        <button class="btn">立即体验 →</button>
      </router-link>
      <router-link to="/manus-app" class="app-card">
        <div class="app-icon robot-icon">
          <div class="robot-icon-content">🤖</div>
        </div>
        <h2>AI超级智能体</h2>
        <p>全能型AI助手，解决各类专业问题</p>
        <button class="btn">立即体验 →</button>
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.home {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0 20px;
  position: relative;
  overflow: hidden;
}

.home::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(circle at 20% 80%, rgba(100, 100, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 100, 150, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 40% 40%, rgba(100, 255, 200, 0.1) 0%, transparent 50%);
  z-index: 0;
}

.header {
  text-align: center;
  margin-bottom: 60px;
  z-index: 1;
}

.header h1 {
  font-size: 3.5rem;
  font-weight: bold;
  background: linear-gradient(45deg, #00f2fe, #4facfe, #00f2fe);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 0 20px rgba(0, 242, 254, 0.5);
  margin-bottom: 10px;
  letter-spacing: 2px;
}

.header p {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
  letter-spacing: 1px;
}

.app-list {
  display: flex;
  gap: 40px;
  justify-content: center;
  flex-wrap: wrap;
  z-index: 1;
  max-width: 900px;
  width: 100%;
}

.app-card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  padding: 30px;
  width: 350px;
  text-decoration: none;
  color: white;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.app-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0, 242, 254, 0.2);
  border-color: rgba(0, 242, 254, 0.5);
}

.app-icon {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  position: relative;
  overflow: hidden;
}

.love-icon {
  background: linear-gradient(135deg, #ff6b6b, #ee5a6f);
  box-shadow: 0 0 20px rgba(255, 107, 107, 0.5);
}

.robot-icon {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  box-shadow: 0 0 20px rgba(79, 172, 254, 0.5);
}

.heart-icon {
  font-size: 40px;
  animation: pulse 2s infinite;
}

.robot-icon-content {
  font-size: 40px;
  animation: rotate 4s linear infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.app-card h2 {
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: white;
}

.app-card p {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 20px;
  flex-grow: 1;
}

.btn {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  border: none;
  border-radius: 30px;
  padding: 12px 30px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
}

.btn:hover {
  background: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%);
  box-shadow: 0 0 20px rgba(0, 242, 254, 0.5);
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .header h1 {
    font-size: 2.5rem;
  }
  
  .app-list {
    gap: 20px;
  }
  
  .app-card {
    width: 100%;
    max-width: 350px;
  }
}
</style>
