FROM node:22-alpine

WORKDIR /my-app-node

COPY package.json ./
RUN npm install

COPY . .

EXPOSE 8080

CMD [ "node" ,"app" ]