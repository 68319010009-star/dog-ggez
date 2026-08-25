FROM node:18-alpine
WORKDIR /app

# คัดลอก package.json จากโฟลเดอร์ backend
COPY backend/package*.json ./
RUN npm install

# คัดลอกโค้ดทั้งหมดใน backend
COPY backend/ ./

EXPOSE 5000
CMD ["node", "server.js"]