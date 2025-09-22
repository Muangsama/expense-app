# Dockerfile (app)
FROM node:20-alpine


WORKDIR /app


# ติดตั้ง dependencies แยกชั้นเพื่อ cache ได้ดี
COPY package.json package-lock.json* ./
RUN npm install --omit=dev


# คัดลอกซอร์สโค้ด
COPY src ./src


EXPOSE 3000
CMD ["npm", "start"]