import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateInternalUpdateDto {
  @IsString()
  content: string;

  @IsOptional()
  @IsString()
  blocker?: string;

  @IsNumber()
  projectId: number;

  @IsNumber()
  developerId: number;
}