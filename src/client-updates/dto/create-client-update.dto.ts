import { IsNumber, IsString } from 'class-validator';

export class CreateClientUpdateDto {
  @IsString()
  title: string;

  @IsString()
  content: string;

  @IsNumber()
  projectId: number;

  @IsNumber()
  projectManagerId: number;
}