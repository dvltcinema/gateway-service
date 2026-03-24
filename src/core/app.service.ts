import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
	async getHello() {
		return {
			massage: "Welcome to DevoltonCinemaApi"
		};
	}
	async health(){
		return {
			status: "ok",
			timestamp: new Date().toISOString()
		}
	}
}
