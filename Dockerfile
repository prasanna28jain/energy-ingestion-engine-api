# 1️ Use lightweight Node image
FROM node:20-alpine

# 2️ Create app directory
WORKDIR /app

# 3️ Copy dependency files
COPY package*.json ./

# 4️ Install dependencies
RUN npm install

# 5️ Copy source code
COPY . .

# 6️ Build NestJS app
RUN npm run build

# 7️ Expose app port
EXPOSE 3000

# 8️ Run the app
CMD ["node", "dist/main.js"]
