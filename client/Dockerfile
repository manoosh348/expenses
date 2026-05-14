FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

# Clean install - removes any corrupted node_modules
RUN rm -rf node_modules && npm cache clean --force && npm install

COPY . .

EXPOSE 3000
CMD ["npm", "start"]