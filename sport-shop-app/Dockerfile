FROM node:22-alpine
WORKDIR /sport-shop-app
COPY package.json .
RUN npm install
COPY . .
CMD npm start
