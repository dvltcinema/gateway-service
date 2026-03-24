import {
  BadRequestException,
  Body,
  Controller,
  FileTypeValidator,
  Get,
  HttpCode,
  HttpStatus, MaxFileSizeValidator,
  ParseFilePipe,
  Patch,
  UploadedFile,
  UseInterceptors
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOkResponse, ApiOperation } from "@nestjs/swagger";
import { UsersClientGrpc } from "./users.grpc";
import { CurrentUser, Protected } from "../../shared/decorators";
import { GetMeResponse, PatchUserRequest } from "./dto";
import { FileInterceptor } from "@nestjs/platform-express";
import { MediaClientGrpc } from "../media/media.grpc";

@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersClientGrpc,
              private readonly media: MediaClientGrpc) {
  }

  @ApiOperation({
    summary: "Get current user profile",
    description: "Return authorized user profile data",
  })
  @ApiOkResponse({
    type: GetMeResponse
  })
  @ApiBearerAuth()
  @Protected()
  @Get("@me")
  @HttpCode(HttpStatus.OK)
  async getMe(@CurrentUser() userId: string) {
    const { user } = await this.users.call("getMe", { id: userId });
    return user;
  }

  @ApiBearerAuth()
  @Patch("@me")
  @Protected()
  @HttpCode(HttpStatus.OK)
  async patchUser(@CurrentUser() userId: string, @Body() dto: PatchUserRequest) {
    return this.users.call("patchUser", { userId, ...dto });

  }

  @ApiOperation({
    summary: "Update user avatar",
    description: "Upload a new avatar for the authorized user",
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: "Image file to upload",
    schema: {
      type: 'object',
      properties: {
        file: { type: "string", format: "binary" },
      }
    }
  })
  @UseInterceptors(FileInterceptor("file"))
  @ApiBearerAuth()
  @Patch("@me/avatar")
  @Protected()
  @HttpCode(HttpStatus.OK)
  async changeAvatar(@CurrentUser() userId: string, @UploadedFile(new ParseFilePipe({
    validators: [
      new MaxFileSizeValidator({
        maxSize: 10 * 1024 * 1024,
        message: 'Размер файла не должен превышать 10MB',
      }),
      new FileTypeValidator({
        fileType: /(jpg|jpeg|png|webp|gif)$/i,
      }),
    ],
    exceptionFactory(error) {
      if (error.includes('File is too large'))
        throw new BadRequestException(
          'File size more 10MB',
        );

      if (error.includes('Invalid file type'))
        throw new BadRequestException(
          'File need have this extensions: JPG, PNG, WEBP, GIF',
        );

      throw new BadRequestException('Incorrect file');
    },
  })) file: Express.Multer.File) {

    // const res =await this.media.upload({
    //   fileName: randomBytes(16).toString("hex"),
    //   folder: 'users',
    //   contentType: file.mimetype,
    //   data: new Uint32Array(file.buffer),
    //   resizeWidth: 512,
    //   resizeHeight: 512,
    //
    // })

    return this.users.call("patchUser", {
      userId,
      avatar: "res.url"
    });

  }


}
