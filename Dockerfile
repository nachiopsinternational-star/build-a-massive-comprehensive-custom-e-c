FROM node:18-alpine
WORKDIR /app
ENV CI=false
COPY . .
RUN npm install --no-audit --no-fund
RUN npm run build --workspace=frontend
EXPOSE 3000
CMD ["npm", "start"]
