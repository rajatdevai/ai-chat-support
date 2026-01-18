import {worker as aiWorker } from "bullmq"
import { redisClient } from "../config/redis" 
import Message from "../models/Message"
import {streamAIResponse} from "../services/openai.services"

